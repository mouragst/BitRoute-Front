export interface PasteData {
  pasteContent: string;
  createdAt: string;
  expirationLengthInMinutes: number | null;
  title?: string;
  visibility?: 'public' | 'unlisted' | 'private';
  author?: string;
  views?: number;
}
