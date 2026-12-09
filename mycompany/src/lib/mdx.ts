import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const WORK_DIR = path.join(process.cwd(), 'content', 'work');

export interface WorkFrontmatter {
  number: string;
  title: string;
  client: string;
  category: string;
  year: string;
  summary: string;
  image: string;
  imageAlt: string;
  tags: string[];
  isPlaceholder?: boolean;
  externalUrl?: string;
}

export interface WorkEntry {
  slug: string;
  frontmatter: WorkFrontmatter;
  content: string;
}

export function getAllWorkEntries(): WorkEntry[] {
  if (!fs.existsSync(WORK_DIR)) return [];
  const files = fs.readdirSync(WORK_DIR).filter((f) => f.endsWith('.mdx'));

  return files
    .map((file) => {
      const slug = file.replace(/\.mdx$/, '');
      const raw = fs.readFileSync(path.join(WORK_DIR, file), 'utf8');
      const { data, content } = matter(raw);
      return {
        slug,
        frontmatter: data as WorkFrontmatter,
        content,
      };
    })
    .sort((a, b) => a.frontmatter.number.localeCompare(b.frontmatter.number));
}

export function getWorkEntryBySlug(slug: string): WorkEntry | undefined {
  return getAllWorkEntries().find((item) => item.slug === slug);
}
