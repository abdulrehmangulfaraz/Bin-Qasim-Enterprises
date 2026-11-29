import { useState, useRef, ChangeEvent, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Octokit } from '@octokit/rest';
import { LogOut, UploadCloud, Plus, ArrowLeft, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { useAuth } from '../context/auth-context';
import BrandLogo from '../components/BrandLogo';
import ThemeToggle from '../components/ThemeToggle';
import type { Project } from '../types/project';

interface StatusFeedback {
  type: 'info' | 'success' | 'error';
  message: string;
}

function decodeBase64Utf8(base64Content: string): string {
  const normalized = base64Content.replace(/\s/g, '');
  const binaryString = window.atob(normalized);
  const bytes = Uint8Array.from(binaryString, (char) => char.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

const Admin = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusFeedback, setStatusFeedback] = useState<StatusFeedback | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    category: 'Residential',
    location: '',
    value: '',
    duration: '',
    description: '',
  });
  const [imageFiles, setImageFiles] = useState<File[]>([]);

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setImageFiles(Array.from(e.target.files));
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (imageFiles.length === 0) {
      setStatusFeedback({
        type: 'error',
        message: 'Please select at least one image for the project.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatusFeedback({ type: 'info', message: 'Starting repository sync...' });

    const octokit = new Octokit({ auth: import.meta.env.VITE_GITHUB_TOKEN });
    const owner = import.meta.env.VITE_GITHUB_OWNER;
    const repo = import.meta.env.VITE_GITHUB_REPO;
    const branch = 'main';

    try {
      setStatusFeedback({ type: 'info', message: 'Fetching latest commit from GitHub...' });
      const {
        data: {
          object: { sha: latestCommitSha },
        },
      } = await octokit.rest.git.getRef({ owner, repo, ref: `heads/${branch}` });

      const {
        data: { sha: baseTreeSha },
      } = await octokit.rest.git.getCommit({ owner, repo, commit_sha: latestCommitSha });

      setStatusFeedback({ type: 'info', message: 'Reading current public/projects.json...' });
      const { data: currentProjectsFile } = await octokit.rest.repos.getContent({
        owner,
        repo,
        path: 'public/projects.json',
        ref: branch,
      });

      if (
        Array.isArray(currentProjectsFile) ||
        !('content' in currentProjectsFile) ||
        typeof currentProjectsFile.content !== 'string'
      ) {
        throw new Error('Unable to read public/projects.json content from GitHub.');
      }

      const projectsContent = decodeBase64Utf8(currentProjectsFile.content);
      const projects = JSON.parse(projectsContent) as Project[];
      const newProjectId =
        projects.length > 0 ? Math.max(...projects.map((p) => p.id)) + 1 : 1;

      setStatusFeedback({
        type: 'info',
        message: `Uploading ${imageFiles.length} asset${imageFiles.length > 1 ? 's' : ''}...`,
      });

      const imageUploadPromises = imageFiles.map(async (file) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        const base64Image = await new Promise<string>((resolve, reject) => {
          reader.onload = () => {
            const result = reader.result;
            if (typeof result !== 'string') {
              reject(new Error(`Failed to encode ${file.name}`));
              return;
            }
            resolve(result.split(',')[1] ?? '');
          };
          reader.onerror = () => reject(new Error(`Failed to read ${file.name}`));
        });

        const imageBlob = await octokit.rest.git.createBlob({
          owner,
          repo,
          content: base64Image,
          encoding: 'base64',
        });

        return {
          sha: imageBlob.data.sha,
          path: `public/uploads/projects/${newProjectId}-${file.name}`,
        };
      });

      const uploadedImages = await Promise.all(imageUploadPromises);
      const newImagePaths = uploadedImages.map((img) => `/${img.path.replace('public/', '')}`);

      setStatusFeedback({ type: 'info', message: 'Updating project catalog...' });
      const newProject: Project = {
        id: newProjectId,
        ...formData,
        images: newImagePaths,
      };

      const updatedProjects = [newProject, ...projects];
      const updatedProjectsContent = JSON.stringify(updatedProjects, null, 2);
      const jsonBlob = await octokit.rest.git.createBlob({
        owner,
        repo,
        content: updatedProjectsContent,
        encoding: 'utf-8',
      });

      setStatusFeedback({ type: 'info', message: 'Preparing Git commit tree...' });
      const newTreeEntries = uploadedImages.map((img) => ({
        path: img.path,
        mode: '100644' as const,
        type: 'blob' as const,
        sha: img.sha,
      }));
      newTreeEntries.push({
        path: 'public/projects.json',
        mode: '100644',
        type: 'blob',
        sha: jsonBlob.data.sha,
      });

      const newTree = await octokit.rest.git.createTree({
        owner,
        repo,
        base_tree: baseTreeSha,
        tree: newTreeEntries,
      });

      setStatusFeedback({ type: 'info', message: 'Committing and updating main branch...' });
      const newCommit = await octokit.rest.git.createCommit({
        owner,
        repo,
        message: `feat: add new project '${formData.title}'`,
        tree: newTree.data.sha,
        parents: [latestCommitSha],
      });

      await octokit.rest.git.updateRef({
        owner,
        repo,
        ref: `heads/${branch}`,
        sha: newCommit.data.sha,
      });

      setStatusFeedback({
        type: 'success',
        message: 'Project committed successfully. Your production site is redeploying.',
      });
      setFormData({
        title: '',
        category: 'Residential',
        location: '',
        value: '',
        duration: '',
        description: '',
      });
      setImageFiles([]);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      console.error('Error submitting project:', error);
      setStatusFeedback({
        type: 'error',
        message: `Error publishing project: ${(error as Error).message}`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const underlineFieldClasses =
    'w-full bg-transparent border-0 border-b border-[var(--border-subtle)] focus:border-accent focus:outline-none px-0 py-3 text-[16px] text-ink-primary placeholder:text-ink-secondary/60 transition-colors rounded-none';

  return (
    <div className="min-h-screen bg-canvas bg-drafting-grid text-ink-secondary transition-colors duration-500">
      <header className="sticky top-0 z-30 bg-canvas/85 backdrop-blur-md border-b border-[var(--border-subtle)]">
        <div className="container mx-auto px-4 lg:px-8 py-3 lg:py-4 flex flex-wrap items-center justify-between gap-3 lg:gap-4">
          <div className="flex items-center gap-5">
            <BrandLogo />
            <span className="hidden sm:inline-block h-6 w-px bg-[var(--border-subtle)]" />
            <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
              Portfolio Publisher
            </span>
          </div>

          <div className="flex items-center gap-2.5 lg:gap-3">
            <ThemeToggle />

            <Link
              to="/"
              className="inline-flex items-center gap-2 min-h-[44px] lg:min-h-0 px-3.5 lg:px-4 py-2 rounded-full border border-[var(--border-subtle)] hover:border-accent font-sans text-[13px] font-medium tracking-[0.01em] text-ink-primary transition-all duration-200 active:scale-[0.98]"
            >
              <ArrowLeft size={14} strokeWidth={1.5} className="text-accent" />
              <span className="hidden sm:inline">Public Site</span>
              <span className="sm:hidden">Site</span>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 min-h-[44px] lg:min-h-0 px-3.5 lg:px-4 py-2 rounded-full border border-red-500/40 bg-red-500/10 hover:bg-red-500/20 font-sans text-[13px] font-medium tracking-[0.01em] text-red-700 dark:text-red-300 transition-all duration-200 active:scale-[0.98]"
            >
              <LogOut size={14} strokeWidth={1.5} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-5 lg:px-8 py-10 lg:py-16 max-w-4xl">
        <div className="pb-6 lg:pb-8 mb-8 lg:mb-10 border-b border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-accent mb-2">
              Repository // Main Branch
            </span>
            <h1 className="font-display text-[1.45rem] sm:text-[1.75rem] lg:text-[2.5rem] font-semibold tracking-[-0.025em] lg:tracking-[-0.03em] leading-[1.18] lg:leading-[1.12] text-ink-primary">
              Publish <span className="text-accent font-semibold">Case Study</span>
            </h1>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
            GitHub Octokit Sync
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label
              htmlFor="title"
              className="block font-sans text-[12px] font-medium text-ink-secondary mb-1"
            >
              Project Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className={underlineFieldClasses}
              placeholder="e.g., Clifton Corporate Atrium"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label
                htmlFor="category"
                className="block font-sans text-[12px] font-medium text-ink-secondary mb-1"
              >
                Category *
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className={`${underlineFieldClasses} cursor-pointer`}
                required
              >
                <option value="Residential" className="bg-canvas text-ink-primary">
                  Residential
                </option>
                <option value="Commercial" className="bg-canvas text-ink-primary">
                  Commercial
                </option>
                <option value="Industrial" className="bg-canvas text-ink-primary">
                  Industrial
                </option>
                <option value="Renovation" className="bg-canvas text-ink-primary">
                  Renovation
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="location"
                className="block font-sans text-[12px] font-medium text-ink-secondary mb-1"
              >
                Location *
              </label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                className={underlineFieldClasses}
                placeholder="e.g., DHA Phase 8, Karachi"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label
                htmlFor="value"
                className="block font-sans text-[12px] font-medium text-ink-secondary mb-1"
              >
                Project Value *
              </label>
              <input
                type="text"
                id="value"
                name="value"
                value={formData.value}
                onChange={handleInputChange}
                className={underlineFieldClasses}
                placeholder="e.g., $3.2M"
                required
              />
            </div>

            <div>
              <label
                htmlFor="duration"
                className="block font-sans text-[12px] font-medium text-ink-secondary mb-1"
              >
                Project Duration *
              </label>
              <input
                type="text"
                id="duration"
                name="duration"
                value={formData.duration}
                onChange={handleInputChange}
                className={underlineFieldClasses}
                placeholder="e.g., 16 Months"
                required
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="image"
              className="block font-sans text-[12px] font-medium text-ink-secondary mb-3"
            >
              Project Photography * (JPG / PNG / WebP)
            </label>
            <div className="p-6 rounded-2xl bg-tonal/60 border border-dashed border-[var(--border-subtle)] hover:border-accent/60 transition-colors">
              <div className="flex items-center gap-3 mb-3 font-sans text-[14px] text-ink-secondary">
                <UploadCloud size={18} strokeWidth={1.5} className="text-accent shrink-0" />
                <span>Select architectural photographs to upload directly to GitHub.</span>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                id="image"
                name="image"
                onChange={handleFileChange}
                accept="image/*"
                className="w-full font-sans text-[14px] text-ink-secondary file:mr-4 file:py-2 file:px-4 file:rounded-full file:border file:border-accent/50 file:text-[12px] file:font-medium file:bg-canvas file:text-accent hover:file:bg-accent hover:file:text-[#F6F3EE] cursor-pointer"
                required
                multiple
              />
            </div>
          </div>

          {imageFiles.length > 0 && (
            <div className="py-4 border-y border-[var(--border-subtle)]">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent mb-2">
                Queued Assets ({imageFiles.length})
              </p>
              <ul className="space-y-1 text-xs font-mono text-ink-secondary">
                {imageFiles.map((file, idx) => (
                  <li key={`${file.name}-${file.lastModified}-${idx}`}>
                    • {file.name} ({Math.round(file.size / 1024)} KB)
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <label
              htmlFor="description"
              className="block font-sans text-[12px] font-medium text-ink-secondary mb-1"
            >
              Technical Description *
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={4}
              className={underlineFieldClasses}
              placeholder="Describe structural scope, architectural highlights, and deliverables..."
              required
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full min-h-[50px] bg-accent hover:bg-accent-hover text-[#F6F3EE] font-sans text-[13px] font-medium tracking-[0.01em] py-4 px-6 rounded-full transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] inline-flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <Plus size={17} strokeWidth={1.5} />
            <span>{isSubmitting ? 'Publishing to Repository...' : 'Publish Case Study'}</span>
          </button>

          {statusFeedback && (
            <div
              role="status"
              className={`p-4 rounded-2xl border font-sans text-[14px] flex items-start gap-3 ${
                statusFeedback.type === 'error'
                  ? 'bg-red-500/10 border-red-500/40 text-red-700 dark:text-red-300'
                  : statusFeedback.type === 'success'
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-800 dark:text-emerald-300'
                    : 'bg-tonal border-[var(--border-subtle)] text-ink-primary'
              }`}
            >
              {statusFeedback.type === 'error' ? (
                <AlertCircle size={17} strokeWidth={1.5} className="text-red-500 shrink-0 mt-0.5" />
              ) : statusFeedback.type === 'success' ? (
                <CheckCircle2 size={17} strokeWidth={1.5} className="text-emerald-500 shrink-0 mt-0.5" />
              ) : (
                <Info size={17} strokeWidth={1.5} className="text-accent shrink-0 mt-0.5" />
              )}
              <span>{statusFeedback.message}</span>
            </div>
          )}
        </form>
      </main>
    </div>
  );
};

export default Admin;
