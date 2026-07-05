import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { GetStaticPaths, GetStaticProps } from "next";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeHighlight from "rehype-highlight";
import Footer from "@/sections/Footer";
import { getPostBySlug, getPostSlugs, Post } from "@/lib/blog";

interface PostPageProps {
  post: Post;
}

function formatDate(iso: string): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function PostPage({ post }: PostPageProps) {
  return (
    <>
      <Head>
        <title>{post.title} — Mahartha Gemilang</title>
        {post.excerpt && <meta name="description" content={post.excerpt} />}
        <meta property="og:title" content={post.title} />
        {post.excerpt && <meta property="og:description" content={post.excerpt} />}
        <meta property="og:type" content="article" />
        {post.cover && <meta property="og:image" content={post.cover} />}
      </Head>
      <main className="min-h-screen bg-dark-background font-satoshi">
        <article className="mx-auto max-w-3xl px-8 pb-24 pt-32">
          <Link
            href="/blog"
            className="text-sm text-dark-accent transition-opacity hover:opacity-70"
          >
            ← All posts
          </Link>

          <header className="mt-6">
            <h1 className="text-4xl font-bold leading-tight text-dark-text md:text-5xl">
              {post.title}
            </h1>
            <div className="mt-4 flex items-center gap-3 text-sm text-dark-text/50">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span>•</span>
              <span>{post.readingTime}</span>
            </div>
            {post.tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-dark-darkGrey px-3 py-1 text-xs text-dark-accent"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </header>

          {post.cover && (
            <div className="relative mt-8 h-64 w-full overflow-hidden rounded-2xl md:h-80">
              <Image
                src={post.cover}
                alt={post.title}
                fill
                priority
                className="object-cover"
              />
            </div>
          )}

          <div
            className="prose prose-invert mt-10 max-w-none
              prose-headings:font-bold prose-headings:text-dark-text
              prose-a:text-dark-accent prose-a:no-underline hover:prose-a:underline
              prose-strong:text-dark-text
              prose-code:text-dark-accent prose-code:before:content-none prose-code:after:content-none
              prose-pre:rounded-xl prose-pre:bg-dark-darkGrey
              prose-blockquote:border-l-dark-accent prose-blockquote:text-dark-text/70
              prose-img:rounded-xl"
          >
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeSlug, rehypeHighlight]}
            >
              {post.content}
            </ReactMarkdown>
          </div>

          <div className="mt-16 border-t border-dark-darkGrey pt-8">
            <Link
              href="/blog"
              className="text-dark-accent transition-opacity hover:opacity-70"
            >
              ← Back to all posts
            </Link>
          </div>
        </article>
        <Footer />
      </main>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: getPostSlugs().map((slug) => ({ params: { slug } })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<PostPageProps> = async ({
  params,
}) => {
  const slug = params?.slug as string;
  return {
    props: {
      post: getPostBySlug(slug),
    },
  };
};
