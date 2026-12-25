import React from 'react';
import { Section } from './Section';
import { getPublishedPosts } from '../blogPosts';
import { BlogCard } from './BlogCard';
import { TangleLine } from './TangleLine';
import { WaveSurface } from './WaveSurface';

export const BlogList: React.FC = () => {
  const posts = getPublishedPosts();

  return (
    <Section
      id="blog"
      title="Blog"
      subtitle="Personal reflections on the ideas, experiences, and recent events that have changed how I think."
      className="overflow-x-clip"
      backdrop={<WaveSurface kind="sea" className="sticky top-0 block h-screen w-full opacity-60 xl:opacity-80" />}
      decoration={
        <TangleLine className="absolute bottom-0 left-[800px] hidden h-[150px] w-[calc(50vw-224px)] xl:block" />
      }
    >
      {posts.length ? (
        <div className="max-w-4xl space-y-6">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <p className="text-ink-700">No posts yet.</p>
      )}
    </Section>
  );
};
