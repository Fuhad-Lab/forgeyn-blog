'use client';

import { PostView } from './PostView';
import { BlogShell, useBlogNav } from './BlogShell';
import type { Post } from '@/content/posts';

export function PostScreen({ post }: { post: Post }) {
  const { openPost, goHome } = useBlogNav();
  return (
    <BlogShell>
      <PostView post={post} onOpenPost={openPost} onHome={() => goHome('latest')} />
    </BlogShell>
  );
}
