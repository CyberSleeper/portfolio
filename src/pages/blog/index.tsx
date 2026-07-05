import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { GetStaticProps } from "next";
import FadeIn from "@/components/animations/fadeIn";
import Footer from "@/sections/Footer";
import { getAllPostsMeta, PostMeta } from "@/lib/blog";

interface BlogIndexProps {
  posts: PostMeta[];
}

function formatDate(iso: string): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

const PostCard = ({ post }: { post: PostMeta }) => (
  <Link href={`/blog/${post.slug}`} className="group block">
    <article className="h-full overflow-hidden rounded-2xl bg-dark-darkGrey shadow-2xl transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-dark-accent/20">
      {post.cover && (
        <div className="relative h-44 w-full overflow-hidden">
          <Image
            src={post.cover}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}
      <div className="flex flex-col gap-3 p-6">
        <div className="flex items-center gap-3 text-sm text-dark-text/50">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>•</span>
          <span>{post.readingTime}</span>
        </div>
        <h2 className="text-2xl font-bold text-dark-text transition-colors group-hover:text-dark-accent">
          {post.title}
        </h2>
        <p className="text-dark-text/70 font-thin">{post.excerpt}</p>
        {post.tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-dark-background px-3 py-1 text-xs text-dark-accent"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  </Link>
);

export default function BlogIndex({ posts }: BlogIndexProps) {
  return (
    <>
      <Head>
        <title>Blog — Mahartha Gemilang</title>
        <meta
          name="description"
          content="Writings on software engineering, web development, and things I learn along the way."
        />
      </Head>
      <main className="min-h-screen bg-dark-background font-satoshi">
        <div className="mx-auto max-w-5xl px-8 pb-24 pt-32 md:px-12">
          <FadeIn>
            <h1 className="text-4xl font-bold text-dark-text md:text-6xl">Blog</h1>
            <p className="mt-4 max-w-2xl text-lg font-thin text-dark-text/70">
              Notes on software engineering, web development, and whatever else I
              happen to be figuring out.
            </p>
          </FadeIn>

          {posts.length === 0 ? (
            <p className="mt-16 text-dark-text/60">
              No posts yet — check back soon.
            </p>
          ) : (
            <div className="mt-16 grid gap-8 md:grid-cols-2">
              {posts.map((post) => (
                <FadeIn key={post.slug}>
                  <PostCard post={post} />
                </FadeIn>
              ))}
            </div>
          )}

          <div className="mt-16">
            <Link
              href="/"
              className="text-dark-accent transition-opacity hover:opacity-70"
            >
              ← Back home
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    </>
  );
}

export const getStaticProps: GetStaticProps<BlogIndexProps> = async () => {
  return {
    props: {
      posts: getAllPostsMeta(),
    },
  };
};
