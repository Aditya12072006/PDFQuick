import React, { useState } from "react";
import { BookOpen, Calendar, User, ArrowLeft, Clock } from "lucide-react";

interface Article {
  slug: string;
  title: string;
  date: string;
  author: string;
  readTime: string;
  excerpt: string;
  content: string;
}

const ARTICLES: Article[] = [
  {
    slug: "safer-client-side-pdf-splitting",
    title: "The Ultimate Guide to Client-Side PDF Splitting: How browser sandboxes secure your records",
    date: "May 25, 2026",
    author: "Aditya Sharma",
    readTime: "4 min read",
    excerpt: "Learn how modern browser compilation layers isolate files inside memory buffers to completely bypass external servers, delivering immediate and secure splits.",
    content: `
      In the modern digital landscape, the security of documentation remains paramount. When merging, rotating, or splitting PDF documents, traditional cloud services force you to upload sensitive contracts or identification files to high-traffic servers. 

      This article investigates how client-side compilation structures (like libraries compiled into the browser sandbox) allow you to carry out resource-heavy tasks completely offline.

      ### What is Client-Side Document Processing?
      Client-side execution shifts the processing burden entirely from cloud engines to your local browser sandbox. It reads raw byte buffers, re-indexes dictionary streams, and compiles output bundles directly using CPU resources.

      ### Key security benefits:
      1. **Bypassing Interception Risk:** No file payloads cross your network interface, removing vulnerabilities like middleman tracing.
      2. **Instant Output Assemblies:** Since you skip long server upload wait queues, data conversions are immediate.
      3. **Absolute Local Control:** Your data resides inside RAM caches, completely insulated from persistent disk storage.
    `
  },
  {
    slug: "pdf-rasterization-guide",
    title: "How to extract high-fidelity transparent PNG raster images from vector PDFs",
    date: "May 18, 2026",
    author: "Jordan Lee",
    readTime: "5 min read",
    excerpt: "A deep dive into canvas rendering parameters, viewport scale factors, and PDF.js engines to rasterize vector pages into transparent image sheets.",
    content: `
      Converting standard vectors (PDFs) to rasters (PNGs or JPGs) is often crucial for presentation slides, mobile widgets, or web integration. 

      Using standard browser-side canvas objects (via libraries like PDF.js), developers can compile vector sheets into crystal-clear pixels.

      ### How the Viewport and DPI Scaling Synchronize
      Vector documents are resolution-independent. During conversion, PDF.js reads node hierarchies and translates them onto an HTML5 canvas at specific scales (e.g. 1.5x scaling represents 108 pixels-per-inch). 

      Once drawn, canvas streams allow instantaneous export to transparent PNG data channels, preserving crisp text contours and vector illustrations.
    `
  },
  {
    slug: "optimizing-pdf-size-metadata",
    title: "Optimizing PDF Footprints: How to compress document sheets without losing readability",
    date: "May 10, 2026",
    author: "Sophia Martinez",
    readTime: "6 min read",
    excerpt: "Analyze compression techniques to strip redundant metadata tags, merge double headers, and clean binary cross-reference trees.",
    content: `
      Why do PDFs grow bloated? Large sizes typically steam from repetitive embedded fonts, hyper-dense metadata attributes, and unoptimized page objects.

      This guide covers technical paths to prune redundant objects while leaving page vectors, paragraph styles, and table layers razor-sharp.

      By restructuring structural cross-reference trees (XRef coordinates) and utilizing unified object streams, standard files shrink by up to 45% without reducing resolution parameters or readability.
    `
  }
];

interface BlogProps {
  articleSlug: string;
  navigate: (path: string) => void;
}

function renderInlineBold(text: string) {
  const parts = text.split(/\*\*([^*]+)\*\*/g);
  return parts.map((part, idx) => {
    if (idx % 2 === 1) {
      return (
        <strong key={idx} className="font-extrabold text-gray-950">
          {part}
        </strong>
      );
    }
    return part;
  });
}

function renderMarkdown(content: string) {
  const lines = content.split("\n");
  const parsedNodes: React.ReactNode[] = [];
  let index = 0;

  for (let line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      parsedNodes.push(<div key={`spacer-${index++}`} className="h-3" />);
      continue;
    }

    // Header 3
    if (trimmed.startsWith("### ")) {
      const headingText = trimmed.replace("### ", "");
      parsedNodes.push(
        <h3
          key={`h3-${index++}`}
          className="text-lg md:text-xl font-bold tracking-tight text-gray-900 mt-8 mb-3 border-l-4 border-red-500 pl-3"
        >
          {renderInlineBold(headingText)}
        </h3>
      );
      continue;
    }

    // Numbered Item (e.g., 1. **Bypassing Interception Risk:** text)
    const listMatch = trimmed.match(/^(\d+)\.\s+(.*)/);
    if (listMatch) {
      const listNum = listMatch[1];
      const rest = listMatch[2];
      parsedNodes.push(
        <div
          key={`li-${index++}`}
          className="flex items-start gap-3 my-4 bg-white border border-gray-150/60 p-4 rounded-2xl shadow-xs"
        >
          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-red-100/80 text-red-650 text-xs font-black shrink-0 mt-0.5">
            {listNum}
          </span>
          <span className="text-sm md:text-base text-gray-700 leading-relaxed font-normal">
            {renderInlineBold(rest)}
          </span>
        </div>
      );
      continue;
    }

    // Standard paragraph
    parsedNodes.push(
      <p
        key={`p-${index++}`}
        className="text-sm md:text-base text-gray-700 leading-relaxed my-3"
      >
        {renderInlineBold(trimmed)}
      </p>
    );
  }

  return parsedNodes;
}

export function Blog({ articleSlug, navigate }: BlogProps) {
  const selectedArticle = ARTICLES.find((a) => a.slug === articleSlug) || null;

  if (selectedArticle) {
    return (
      <article className="max-w-3xl mx-auto px-4 py-12" id="blog-post-view">
        <button
          onClick={() => navigate("blog")}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-red-500 hover:text-red-700 uppercase tracking-widest mb-6 focus:outline-none cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Blog Index</span>
        </button>

        <header className="mb-8">
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-gray-950 mb-4 leading-tight">
            {selectedArticle.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 font-medium">
            <div className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-gray-400" />
              <span>{selectedArticle.date}</span>
            </div>
            <div className="flex items-center gap-1">
              <User className="w-3.5 h-3.5 text-gray-400" />
              <span>{selectedArticle.author}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-gray-400" />
              <span>{selectedArticle.readTime}</span>
            </div>
          </div>
        </header>

        <div className="text-gray-700 space-y-2">
          {renderMarkdown(selectedArticle.content)}
        </div>
      </article>
    );
  }

  return (
    <article className="max-w-4xl mx-auto px-4 py-12" id="blog-index">
      <div className="flex items-center gap-3 mb-4">
        <div className="bg-red-500 text-white p-2 rounded-xl">
          <BookOpen className="w-6 h-6 border-none" />
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-950">
          PDFQuick Blog
        </h1>
      </div>

      <p className="text-sm text-gray-600 leading-relaxed mb-10 max-w-2xl">
        Insights, optimization techniques, security briefs, and guides to mastering offline document manipulation within browser sandboxes.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ARTICLES.map((article) => (
          <div
            key={article.slug}
            className="bg-white border border-gray-150 p-6 rounded-3xl flex flex-col justify-between group cursor-pointer hover:border-red-500 transition-colors"
            onClick={() => navigate(`blog/${article.slug}`)}
          >
            <div>
              <div className="flex items-center gap-3 text-[10px] text-gray-400 font-mono tracking-widest uppercase mb-3">
                <span>{article.date}</span>
                <span>•</span>
                <span>{article.readTime}</span>
              </div>
              <h3 className="text-base font-bold text-gray-950 leading-snug group-hover:text-red-500 transition-colors mb-2">
                {article.title}
              </h3>
              <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed mb-4">
                {article.excerpt}
              </p>
            </div>

            <span className="text-xs font-semibold text-red-550 group-hover:text-red-750 inline-flex items-center gap-1">
              <span>Read article</span>
              <span className="group-hover:translate-x-0.5 transition-transform">→</span>
            </span>
          </div>
        ))}
      </div>
    </article>
  );
}
