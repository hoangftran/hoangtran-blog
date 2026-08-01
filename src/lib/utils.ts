import type { Post } from '@/content.config';

export function getPostSlug(post: Post): string {
  return post.data.slug || post.id.replace(/\.(md|mdx)$/, '');
}

export function getPostUrl(post: Post): string {
  return `/posts/${getPostSlug(post)}/`;
}

export function getPostCover(post: Post): string {
  return (
    post.data.cover ||
    'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80'
  );
}
