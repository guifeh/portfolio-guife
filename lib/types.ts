export type ProjectType = "personal" | "professional";

export interface Project {
  id: number;
  name: string;
  description: string;
  type: ProjectType;
  github_url: string | null;
  tech_stack: string[];
  display_order: number;
  created_at: string;
}

export interface ProjectInput {
  name: string;
  description: string;
  type: ProjectType;
  github_url?: string | null;
  tech_stack: string[];
  display_order?: number;
}

export type BookStatus = "read" | "wishlist";

export interface Book {
  id: number;
  title: string;
  cover_url: string;
  amazon_url: string;
  status: BookStatus;
  display_order: number;
  created_at: string;
}

export interface BookInput {
  title: string;
  cover_url: string;
  amazon_url: string;
  status: BookStatus;
  display_order?: number;
}
