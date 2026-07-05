---
title: "Hello, World: Starting a Blog"
date: "2026-07-01"
excerpt: "Why I'm adding a writing space to my portfolio, and how it works under the hood."
tags: ["meta", "nextjs"]
---

I finally added a blog to my portfolio. For a long time this site was a single
animated landing page — nice to look at, but not a place I could actually *write*.
This post is both the first entry and a quick tour of how the blog is built.

## Why write?

Writing forces me to understand things properly. It's easy to convince yourself
you know how something works until you try to explain it to someone else. So this
is my space for notes on software engineering, web development, and whatever
rabbit hole I've fallen into lately.

## How it works

Posts are just Markdown files in `content/blog/`. No CMS, no database — the same
idea as Jekyll or Hugo:

1. I write a `.md` file with a bit of frontmatter at the top.
2. Next.js reads it at build time with `getStaticProps`.
3. `react-markdown` renders it into a nicely styled page.

Here's roughly what the frontmatter looks like:

```yaml
title: "Hello, World: Starting a Blog"
date: "2026-07-01"
excerpt: "A short summary for the listing page."
tags: ["meta", "nextjs"]
```

And a snippet of the rendering side:

```tsx
<ReactMarkdown
  remarkPlugins={[remarkGfm]}
  rehypePlugins={[rehypeSlug, rehypeHighlight]}
>
  {post.content}
</ReactMarkdown>
```

## What's supported

Because I'm using `remark-gfm`, GitHub-Flavored Markdown works out of the box:

- **Bold** and *italic* text
- `inline code`
- Lists (like this one)
- [Links](https://github.com/CyberSleeper)

Tables too:

| Feature        | Supported |
| -------------- | --------- |
| Code blocks    | ✅        |
| Tables         | ✅        |
| Task lists     | ✅        |

That's it for the first post. More to come.
