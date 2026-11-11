export type PageId = 'home' | 'about-us' | 'business-consulting' | 'industry-experience' | 'data-analytics' | 'financial-insurance' | 'medicare' | 'why-jimlan' | 'contact';
export type Block = { id: string; kind: 'h1' | 'h2' | 'h3' | 'paragraph' | 'emphasis' | 'list' | 'step' | 'cta'; text: string };
export type Page = { id: PageId; route: string; title: string; description: string; blocks: Block[] };
export type Content = { mode: 'private-review' | 'public'; pages: Record<PageId, Page>; footer: string[]; contentHash: string; origin: string };
