import type Lenis from 'lenis';

let lenisInstance: Lenis | null = null;

export function registerLenis(instance: Lenis | null): void {
  lenisInstance = instance;
}

export function getLenis(): Lenis | null {
  return lenisInstance;
}

export function scrollToSection(sectionId: string, offset = -76): void {
  const element = document.getElementById(sectionId);
  if (!element) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(element, { offset, duration: 1.1 });
  } else {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

export function scrollToTop(): void {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { duration: 1.1 });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
