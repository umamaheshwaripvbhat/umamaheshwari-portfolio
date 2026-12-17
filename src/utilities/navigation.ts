export type PageId = 'home' | 'about' | 'projects' | 'certificates' | 'journey' | 'contact';

export function navigateToPage(page: PageId): void {
  window.dispatchEvent(new CustomEvent<PageId>('studio:navigate', { detail: page }));
}
