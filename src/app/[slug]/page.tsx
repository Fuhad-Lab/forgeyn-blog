import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPost, posts } from '@/content/posts';
import { PostScreen } from '@/components/blog/PostScreen';

// Every article lives at its own URL (/fsp, /studio, …) — shareable,
// reloadable, and per-post metadata for link previews.
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} — News from Forgeyn`,
    description: post.snippet,
    openGraph: {
      title: post.title,
      description: post.snippet,
      siteName: 'News from Forgeyn',
      type: 'article',
      images: [post.image],
    },
  };
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  return <PostScreen post={post} />;
}
