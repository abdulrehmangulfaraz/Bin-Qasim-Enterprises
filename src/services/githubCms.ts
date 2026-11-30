import { Octokit } from '@octokit/rest';
import { PROJECT_CATEGORIES, Project, ProjectCategory } from '../types/project';
import { ProcessedImage } from '../utils/imageProcessor';

export interface ProjectFormValues {
  title: string;
  category: ProjectCategory;
  location: string;
  value: string;
  duration: string;
  description: string;
}

export type OrderedImageItem =
  | {
      kind: 'existing';
      id: string;
      path: string;
    }
  | {
      kind: 'new';
      id: string;
      processed: ProcessedImage;
    };

export type CmsAction =
  | {
      type: 'create';
      form: ProjectFormValues;
      images: OrderedImageItem[];
    }
  | {
      type: 'update';
      projectId: number;
      form: ProjectFormValues;
      images: OrderedImageItem[];
    }
  | {
      type: 'delete';
      projectId: number;
    }
  | {
      type: 'reorder';
      orderedIds: number[];
    };

export interface FetchProjectsResult {
  projects: Project[];
  headSha: string;
  branch: string;
  owner: string;
  repo: string;
}

export interface CommitProjectsResult {
  projects: Project[];
  commitSha: string;
  branch: string;
  createdImagePaths: Record<string, string>;
  deletedFiles: string[];
  commitMessage: string;
}

interface RepoConfig {
  octokit: Octokit;
  owner: string;
  repo: string;
}

interface RepoHeadState {
  branch: string;
  headSha: string;
  baseTreeSha: string;
  existingRepoPaths: Set<string>;
  projects: Project[];
}

interface GitTreeEntry {
  path: string;
  mode: '100644' | '100755' | '040000' | '160000' | '120000';
  type: 'blob' | 'tree' | 'commit';
  sha: string | null;
}

const PROJECTS_JSON_REPO_PATH = 'public/projects.json';
const LOCAL_UPLOADS_PREFIX = '/uploads/projects/';
const REPO_UPLOADS_DIR = 'public/uploads/projects/';

function getRepoConfig(): RepoConfig {
  const token = import.meta.env.VITE_GITHUB_TOKEN?.trim();
  const owner = import.meta.env.VITE_GITHUB_OWNER?.trim();
  const repo = import.meta.env.VITE_GITHUB_REPO?.trim();

  const missing: string[] = [];
  if (!token) missing.push('VITE_GITHUB_TOKEN');
  if (!owner) missing.push('VITE_GITHUB_OWNER');
  if (!repo) missing.push('VITE_GITHUB_REPO');

  if (missing.length > 0) {
    throw new Error(
      `GitHub CMS is not configured. Missing environment variable(s): ${missing.join(', ')}.`
    );
  }

  return {
    octokit: new Octokit({ auth: token }),
    owner: owner as string,
    repo: repo as string,
  };
}

export function isGitHubCmsConfigured(): boolean {
  return Boolean(
    import.meta.env.VITE_GITHUB_TOKEN?.trim() &&
      import.meta.env.VITE_GITHUB_OWNER?.trim() &&
      import.meta.env.VITE_GITHUB_REPO?.trim()
  );
}

function encodeUtf8ToBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  const chunkSize = 0x8000;
  let binary = '';

  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }

  return btoa(binary);
}

function decodeBase64ToUtf8(base64: string): string {
  const cleaned = base64.replace(/\s+/g, '');
  const binary = atob(cleaned);
  const bytes = new Uint8Array(binary.length);

  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }

  return new TextDecoder('utf-8').decode(bytes);
}

function isProjectCategory(value: unknown): value is ProjectCategory {
  return (
    typeof value === 'string' &&
    (PROJECT_CATEGORIES as readonly string[]).includes(value)
  );
}

function normalizeProject(raw: unknown): Project | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const record = raw as Record<string, unknown>;

  const id = typeof record.id === 'number' ? record.id : Number(record.id);
  if (!Number.isFinite(id)) return null;

  const title = typeof record.title === 'string' ? record.title.trim() : '';
  const category: ProjectCategory = isProjectCategory(record.category)
    ? record.category
    : 'Residential';
  const location = typeof record.location === 'string' ? record.location.trim() : '';
  const value = typeof record.value === 'string' ? record.value.trim() : '';
  const duration = typeof record.duration === 'string' ? record.duration.trim() : '';
  const description =
    typeof record.description === 'string' ? record.description.trim() : '';
  const images = Array.isArray(record.images)
    ? record.images.filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
    : [];

  return {
    id,
    title,
    category,
    location,
    value,
    duration,
    images,
    description,
  };
}

export function parseProjectsJson(rawText: string): Project[] {
  const parsed: unknown = JSON.parse(rawText);
  if (!Array.isArray(parsed)) {
    throw new Error('public/projects.json must contain a JSON array of projects.');
  }

  return parsed
    .map(normalizeProject)
    .filter((item): item is Project => item !== null);
}

export function formatGitHubError(error: unknown): string {
  if (error instanceof Error) {
    const status = (error as Error & { status?: number }).status;
    if (status === 401) {
      return 'GitHub authentication failed (401). Verify VITE_GITHUB_TOKEN permissions.';
    }
    if (status === 403) {
      return 'GitHub access denied or rate-limited (403). Verify repository Contents write access.';
    }
    if (status === 404) {
      return 'Repository or branch not found (404). Check VITE_GITHUB_OWNER and VITE_GITHUB_REPO.';
    }
    if (status === 409 || status === 422) {
      return 'Repository state changed concurrently. Refresh from GitHub and retry your change.';
    }
    return error.message;
  }
  return 'An unexpected error occurred while communicating with GitHub.';
}

async function loadRepoHeadState(config: RepoConfig): Promise<RepoHeadState> {
  const { octokit, owner, repo } = config;

  const { data: repoData } = await octokit.repos.get({
    owner,
    repo,
    request: { cache: 'no-store' },
  });

  const branch = repoData.default_branch || 'main';

  const { data: refData } = await octokit.git.getRef({
    owner,
    repo,
    ref: `heads/${branch}`,
    request: { cache: 'no-store' },
  });

  const headSha = refData.object.sha;

  const { data: commitData } = await octokit.git.getCommit({
    owner,
    repo,
    commit_sha: headSha,
    request: { cache: 'no-store' },
  });

  const baseTreeSha = commitData.tree.sha;

  const { data: treeData } = await octokit.git.getTree({
    owner,
    repo,
    tree_sha: baseTreeSha,
    recursive: '1',
    request: { cache: 'no-store' },
  });

  const existingRepoPaths = new Set<string>();
  let projectsBlobSha: string | null = null;

  for (const entry of treeData.tree) {
    if (entry.type === 'blob' && typeof entry.path === 'string') {
      existingRepoPaths.add(entry.path);
      if (entry.path === PROJECTS_JSON_REPO_PATH && typeof entry.sha === 'string') {
        projectsBlobSha = entry.sha;
      }
    }
  }

  let projects: Project[] = [];
  if (projectsBlobSha) {
    const { data: blobData } = await octokit.git.getBlob({
      owner,
      repo,
      file_sha: projectsBlobSha,
      request: { cache: 'no-store' },
    });
    const decoded = decodeBase64ToUtf8(blobData.content);
    projects = parseProjectsJson(decoded);
  }

  return {
    branch,
    headSha,
    baseTreeSha,
    existingRepoPaths,
    projects,
  };
}

function collectReferencedLocalImages(projects: Project[]): Set<string> {
  const referenced = new Set<string>();
  for (const project of projects) {
    for (const imgPath of project.images) {
      if (imgPath.startsWith(LOCAL_UPLOADS_PREFIX)) {
        referenced.add(imgPath);
      }
    }
  }
  return referenced;
}

function publicImagePathToRepoPath(publicPath: string): string | null {
  if (!publicPath.startsWith(LOCAL_UPLOADS_PREFIX)) {
    return null;
  }
  return `public${publicPath}`;
}

export async function fetchProjectsFromRepo(): Promise<FetchProjectsResult> {
  const config = getRepoConfig();
  try {
    const state = await loadRepoHeadState(config);
    return {
      projects: state.projects,
      headSha: state.headSha,
      branch: state.branch,
      owner: config.owner,
      repo: config.repo,
    };
  } catch (error) {
    throw new Error(formatGitHubError(error));
  }
}

export async function commitProjectChanges(
  action: CmsAction
): Promise<CommitProjectsResult> {
  const config = getRepoConfig();

  try {
    const state = await loadRepoHeadState(config);
    const { projects, existingRepoPaths, branch, headSha, baseTreeSha } = state;

    let nextProjects: Project[] = [];
    const blobsToUpload: Array<{ repoPath: string; contentBase64: string }> = [];
    const createdImagePaths: Record<string, string> = {};
    const candidateOrphanPublicPaths: string[] = [];
    let commitMessage = '';

    if (action.type === 'create') {
      const nextId =
        projects.length > 0 ? Math.max(...projects.map((p) => p.id)) + 1 : 1;
      const imagePaths: string[] = [];

      for (const item of action.images) {
        if (item.kind === 'existing') {
          imagePaths.push(item.path);
        } else {
          const publicPath = `${LOCAL_UPLOADS_PREFIX}${item.processed.filename}`;
          const repoPath = `${REPO_UPLOADS_DIR}${item.processed.filename}`;
          imagePaths.push(publicPath);
          blobsToUpload.push({
            repoPath,
            contentBase64: item.processed.base64Content,
          });
          createdImagePaths[publicPath] = item.processed.previewUrl;
        }
      }

      const createdProject: Project = {
        id: nextId,
        title: action.form.title.trim(),
        category: action.form.category,
        location: action.form.location.trim(),
        value: action.form.value.trim(),
        duration: action.form.duration.trim(),
        description: action.form.description.trim(),
        images: imagePaths,
      };

      nextProjects = [createdProject, ...projects];
      commitMessage = `chore(cms): add project "${createdProject.title}" (#${nextId})`;
    } else if (action.type === 'update') {
      const existing = projects.find((p) => p.id === action.projectId);
      if (!existing) {
        throw new Error(`Project #${action.projectId} no longer exists in repository.`);
      }

      const nextImagePaths: string[] = [];
      for (const item of action.images) {
        if (item.kind === 'existing') {
          nextImagePaths.push(item.path);
        } else {
          const publicPath = `${LOCAL_UPLOADS_PREFIX}${item.processed.filename}`;
          const repoPath = `${REPO_UPLOADS_DIR}${item.processed.filename}`;
          nextImagePaths.push(publicPath);
          blobsToUpload.push({
            repoPath,
            contentBase64: item.processed.base64Content,
          });
          createdImagePaths[publicPath] = item.processed.previewUrl;
        }
      }

      const nextPathSet = new Set(nextImagePaths);
      for (const prevPath of existing.images) {
        if (prevPath.startsWith(LOCAL_UPLOADS_PREFIX) && !nextPathSet.has(prevPath)) {
          candidateOrphanPublicPaths.push(prevPath);
        }
      }

      const updatedProject: Project = {
        id: existing.id,
        title: action.form.title.trim(),
        category: action.form.category,
        location: action.form.location.trim(),
        value: action.form.value.trim(),
        duration: action.form.duration.trim(),
        description: action.form.description.trim(),
        images: nextImagePaths,
      };

      nextProjects = projects.map((p) =>
        p.id === action.projectId ? updatedProject : p
      );
      commitMessage = `chore(cms): update project "${updatedProject.title}" (#${updatedProject.id})`;
    } else if (action.type === 'delete') {
      const target = projects.find((p) => p.id === action.projectId);
      if (!target) {
        throw new Error(`Project #${action.projectId} was already removed.`);
      }

      for (const imgPath of target.images) {
        if (imgPath.startsWith(LOCAL_UPLOADS_PREFIX)) {
          candidateOrphanPublicPaths.push(imgPath);
        }
      }

      nextProjects = projects.filter((p) => p.id !== action.projectId);
      commitMessage = `chore(cms): delete project "${target.title}" (#${target.id})`;
    } else {
      const byId = new Map(projects.map((p) => [p.id, p]));
      const ordered: Project[] = [];

      for (const id of action.orderedIds) {
        const match = byId.get(id);
        if (match) {
          ordered.push(match);
          byId.delete(id);
        }
      }

      for (const leftover of byId.values()) {
        ordered.push(leftover);
      }

      nextProjects = ordered;
      commitMessage = 'chore(cms): reorder portfolio projects';
    }

    const stillReferenced = collectReferencedLocalImages(nextProjects);
    const deletedFiles: string[] = [];

    for (const candidatePublicPath of candidateOrphanPublicPaths) {
      if (stillReferenced.has(candidatePublicPath)) {
        continue;
      }
      const repoPath = publicImagePathToRepoPath(candidatePublicPath);
      if (repoPath && existingRepoPaths.has(repoPath) && !deletedFiles.includes(repoPath)) {
        deletedFiles.push(repoPath);
      }
    }

    const formattedJson = `${JSON.stringify(nextProjects, null, 2)}\n`;
    blobsToUpload.push({
      repoPath: PROJECTS_JSON_REPO_PATH,
      contentBase64: encodeUtf8ToBase64(formattedJson),
    });

    const createdBlobs = await Promise.all(
      blobsToUpload.map(async (blob) => {
        const { data } = await config.octokit.git.createBlob({
          owner: config.owner,
          repo: config.repo,
          content: blob.contentBase64,
          encoding: 'base64',
        });
        return {
          repoPath: blob.repoPath,
          sha: data.sha,
        };
      })
    );

    const treeEntries: GitTreeEntry[] = [
      ...createdBlobs.map((blob) => ({
        path: blob.repoPath,
        mode: '100644' as const,
        type: 'blob' as const,
        sha: blob.sha,
      })),
      ...deletedFiles.map((repoPath) => ({
        path: repoPath,
        mode: '100644' as const,
        type: 'blob' as const,
        sha: null,
      })),
    ];

    const { data: newTree } = await config.octokit.git.createTree({
      owner: config.owner,
      repo: config.repo,
      base_tree: baseTreeSha,
      tree: treeEntries,
    });

    const { data: newCommit } = await config.octokit.git.createCommit({
      owner: config.owner,
      repo: config.repo,
      message: commitMessage,
      tree: newTree.sha,
      parents: [headSha],
    });

    await config.octokit.git.updateRef({
      owner: config.owner,
      repo: config.repo,
      ref: `heads/${branch}`,
      sha: newCommit.sha,
    });

    return {
      projects: nextProjects,
      commitSha: newCommit.sha,
      branch,
      createdImagePaths,
      deletedFiles,
      commitMessage,
    };
  } catch (error) {
    throw new Error(formatGitHubError(error));
  }
}
