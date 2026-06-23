export type PostType = 'wird' | 'secret' | 'recette';

export interface Post {
  id: string;
  type: PostType;
  title: { fr: string; en: string };
  arabicText?: string;
  verseReference?: string;
  content: { fr: string; en: string };
  date: string;
}
