'use client';

import { Home } from './Home';
import { BlogShell, useBlogNav } from './BlogShell';

export function HomeScreen() {
  const { openPost } = useBlogNav();
  return (
    <BlogShell>
      <Home onOpenPost={openPost} />
    </BlogShell>
  );
}
