# Blog content

Every `.md` file in this folder becomes a post automatically — Jekyll / Hugo style.
The filename (without `.md`) becomes the URL slug, e.g. `hello-world.md` → `/blog/hello-world`.

## Frontmatter

Each post starts with a YAML frontmatter block:

```yaml
---
title: "Your Post Title"
date: "2026-06-01"            # YYYY-MM-DD, used for sorting (newest first)
excerpt: "One or two sentences shown on the blog listing card."
tags: ["nextjs", "webdev"]   # optional, rendered as chips
cover: "/covers/my-post.jpg"  # optional, path under /public
---
```

After the frontmatter, write standard Markdown. GitHub-Flavored Markdown is
supported (tables, task lists, strikethrough), plus fenced code blocks with
syntax highlighting and automatic heading anchors.

## Adding a post

1. Create `content/blog/my-new-post.md`.
2. Add the frontmatter above.
3. Write your content.
4. Commit + push — Vercel rebuilds and the post appears at `/blog/my-new-post`.

Covers are optional; if you add one, drop the image in `public/covers/`.
