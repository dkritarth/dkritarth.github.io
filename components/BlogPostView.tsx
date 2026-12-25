import React from 'react';
import { getPostBySlug, formatBlogDate } from '../blogPosts';
import { Section } from './Section';
import { AppLink } from './AppLink';
import { ContentImageGrid } from './ContentImageGrid';
import { BlogProse } from './BlogProse';
import { PostArt } from './PostArt';

type BlogPostViewProps = {
  slug: string | null;
};

export const BlogPostView: React.FC<BlogPostViewProps> = ({ slug }) => {
  const post = slug ? getPostBySlug(slug) : undefined;

  if (!post) {
    return (
      <Section id="blog" title="Post not found">
        <p className="text-ink-700">
          We couldn't find that post. It may have been moved or unpublished.
        </p>
        <AppLink href="/blog/" className="mt-4 inline-block text-[16px] text-ink-700 hover:text-ink-900">
          ← Blog
        </AppLink>
      </Section>
    );
  }

  return (
    <div className="relative">
      {/* The post's own drawing, dimmed behind the text and clearer in the side margins */}
      <div className="backdrop-area absolute inset-x-0 -top-[104px] bottom-0 overflow-x-clip">
        <PostArt post={post} className="post-art-page sticky top-0 block h-screen w-full" />
      </div>
      <article className="relative max-w-3xl mx-auto px-6 md:px-10 pb-16 md:pb-24">
        <AppLink href="/blog/" className="text-[16px] text-ink-700 hover:text-ink-900">
          ← Blog
        </AppLink>

        <header className="mt-6 border-b border-ink-200 pb-8">
          <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink-900 tracking-tight">
            {post.title}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[16px] text-ink-700">
            <time dateTime={post.date} className="tabular-nums">
              {formatBlogDate(post.date)}
            </time>
            {post.readingMinutes ? <span>· {post.readingMinutes} min read</span> : null}
          </div>
          {post.tags?.length ? (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span key={tag} className="rounded-md bg-ink-100 px-2 py-0.5 text-[14px] text-ink-700">
                  {tag}
                </span>
              ))}
            </div>
          ) : null}
        </header>

        <ContentImageGrid images={post.hero ? [post.hero] : []} className="mt-8" />

        <BlogProse html={post.content} />

        <hr className="border-ink-200 my-10" />
        <AppLink href="/blog/" className="text-[16px] text-ink-700 hover:text-ink-900">
          ← Blog
        </AppLink>
      </article>
    </div>
  );
};
