export interface IPost {
  _id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  featuredImage: string;
  category: string;
  tags: string[];
  status: 'draft' | 'published';
  views: number;
  readTime: number;
  createdAt: string;
  updatedAt: string;
}

export interface ICategory {
  _id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  postCount: number;
  createdAt: string;
}

export interface IComment {
  _id: string;
  postId: string;
  name: string;
  email: string;
  content: string;
  isApproved: boolean;
  createdAt: string;
}

export interface IAdmin {
  _id: string;
  name: string;
  email: string;
  password: string;
  avatar: string;
  bio: string;
  socialLinks: {
    twitter?: string;
    github?: string;
    linkedin?: string;
    website?: string;
  };
}

export interface ISiteSettings {
  _id: string;
  siteName: string;
  siteDescription: string;
  logo: string;
  favicon: string;
  socialLinks: {
    twitter?: string;
    github?: string;
    linkedin?: string;
    website?: string;
  };
  aboutText: string;
  contactEmail: string;
}
