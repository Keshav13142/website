---
title: Blog formatting example
description: A compact reference for the Markdown elements this blog supports.
slug: formatting-example
draft: false
publishedDate: 2026-09-13
updatedDate: 2026-09-14
---

This is a deliberately practical reference, not a personal story. It shows the elements available when writing a post in plain Markdown.

## A small illustration

<figure>
  <img src="/blog/formatting-example-illustration.svg" width="960" height="480" loading="lazy" alt="An abstract page with a heading, short lines of text, and a highlighted note." />
  <figcaption>An original local SVG illustration used to verify responsive image rendering.</figcaption>
</figure>

## Everyday Markdown

- Lists keep related points easy to scan.
- **Bold text**, _emphasis_, and `inline code` stay distinct.
- [Links remain ordinary links](https://www.markdownguide.org/basic-syntax/).

> Good formatting should clarify the writing, not compete with it.

### A table

| Element | Use it for           | Mobile behaviour           |
| ------- | -------------------- | -------------------------- |
| Heading | A new idea           | Wraps naturally            |
| Table   | A compact comparison | Scrolls within the article |
| Code    | A concrete example   | Scrolls within the article |

### A Java example

```java
record Note(String title, boolean published) {
  boolean isVisible() {
    return published && !title.isBlank();
  }
}
```

Astro provides this syntax highlighting through its built-in Shiki integration; no client-side highlighting library is loaded.

## A simple diagram

<figure>
  <img src="/blog/formatting-example-diagram.svg" width="960" height="320" loading="lazy" alt="A three-step diagram showing Markdown, Astro build, and public blog page." />
  <figcaption>An original SVG diagram of the static publishing path.</figcaption>
</figure>

## Writing a post

Create a `.md` file in `src/content/blog/`. Its frontmatter needs a title, description, lowercase kebab-case `slug`, `draft`, and publication date. Set `draft: true` to keep a post out of the generated site.
