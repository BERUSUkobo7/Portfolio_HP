import { ReactNode } from "react";

export interface ProjectLinks {
  github?: string;
  youtube?: string;
  zenn?: string;
  x?: string;
  [key: string]: string | undefined;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  tags: string[];
  targetTypes?: string[];
  technologies?: string[];
  year?: string | number;
  content?: string; // Markdown content
  links?: ProjectLinks;
  date: string;
}

export interface TagCategories {
  [category: string]: string[];
}

export interface SocialLinkItem {
  id: string;
  name: string;
  url: string;
  icon: ReactNode;
  hoverColor: string;
}

// microCMS raw schema interface
export interface MicroCMSImage {
  url: string;
  height?: number;
  width?: number;
}

export interface MicroCMSArticle {
  id: string;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
  revisedAt?: string;
  title: string;
  description?: string;
  thumbnail?: MicroCMSImage | string;
  tags?: string[] | string;
  targetTypes?: string[] | string;
  technologies?: string[] | string;
  year?: string | number;
  createdAtCustom?: string;
  date?: string;
  content?: string;
  githubUrl?: string;
  youtubeUrl?: string;
  zennUrl?: string;
  xUrl?: string;
  [key: string]: any;
}
