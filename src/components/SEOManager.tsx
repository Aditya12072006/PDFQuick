import { useEffect } from "react";
import { TOOLS, ToolMetadata } from "../types";

// Dynamic Article list import to reference in SEO details
const SEO_ARTICLES = [
  {
    slug: "safer-client-side-pdf-splitting",
    title: "The Ultimate Guide to Client-Side PDF Splitting: How browser sandboxes secure your records",
    excerpt: "Learn how modern browser compilation layers isolate files inside memory buffers to completely bypass external servers, delivering immediate and secure splits."
  },
  {
    slug: "pdf-rasterization-guide",
    title: "How to extract high-fidelity transparent PNG raster images from vector PDFs",
    excerpt: "A deep dive into canvas rendering parameters, viewport scale factors, and PDF.js engines to rasterize vector pages into transparent image sheets."
  },
  {
    slug: "optimizing-pdf-size-metadata",
    title: "Optimizing PDF Footprints: How to compress document sheets without losing readability",
    excerpt: "Analyze compression techniques to strip redundant metadata tags, merge double headers, and clean binary cross-reference trees."
  }
];

interface SEOManagerProps {
  currentPath: string;
}

export function SEOManager({ currentPath }: SEOManagerProps) {
  useEffect(() => {
    // 1. Identify SEO profile parameters based on path
    let title = "PDFQuick - Free Online PDF Tools | Merge, Split, Convert & Protect Safely";
    let description = "Deploy PDFQuick's 100% secure, offline-first free suite of PDF utilities. Merge, split, rotate, compress, repair, protect, and convert PDF files directly inside browser RAM. Absolute privacy with no file uploads.";
    let keywords = "pdf tools, merge pdf, split pdf, rotate pdf, compress pdf, convert word to pdf, excel to pdf, jpg to pdf, pdf to image, pdf search extractor, protect pdf, unlock pdf, edit pdf free online, client-side converter, offline pdf tool";
    let type = "website";
    let schemaJson: any = null;

    // Resolve URL path
    const cleanPath = currentPath.trim().toLowerCase();
    const isBlog = cleanPath.startsWith("blog");
    const blogSlug = isBlog ? cleanPath.replace(/^blog\/?/, "") : "";

    // Find if active path is a registered PDF tool
    const tool = TOOLS.find((t) => t.id === cleanPath);

    if (tool) {
      // PDF Tool Profile
      title = `Free ${tool.name} Tool Online - 100% Private, Secure & Fast | PDFQuick`;
      description = `${tool.description} No installation, no login, and absolutely no external server uploads. Process files instantly in your browser memory limits with zero privacy leaks.`;
      keywords = `${tool.name.toLowerCase()} online, free ${tool.name.toLowerCase()}, secure pdf ${tool.id.replace("-", " ")}, no upload ${tool.name.toLowerCase()}, client-side ${tool.id.replace("-", " ")}, offline pdf tools`;
      
      // Inject WebApplication & FAQPage schema for stellar Google rich snippets
      schemaJson = {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebApplication",
            "@id": `https://pdfquick-tools.web.app/#/${tool.id}`,
            "name": `PDFQuick ${tool.name}`,
            "url": `https://pdfquick-tools.web.app/#/${tool.id}`,
            "description": tool.description,
            "applicationCategory": "BusinessApplication",
            "operatingSystem": "All (Windows, macOS, Linux, iOS, Android)",
            "browserRequirements": "Requires HTML5 Canvas and File API support.",
            "featureList": tool.steps.join(", "),
            "offers": {
              "@type": "Offer",
              "price": "0.00",
              "priceCurrency": "USD"
            }
          },
          {
            "@type": "FAQPage",
            "mainEntity": tool.faqs.map((faq) => ({
              "@type": "Question",
              "name": faq.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
              }
            }))
          }
        ]
      };
    } else if (isBlog && blogSlug) {
      // Specific Blog Article Page Profile
      const article = SEO_ARTICLES.find((a) => a.slug === blogSlug);
      if (article) {
        title = `${article.title} | PDFQuick Security Insights`;
        description = article.excerpt;
        keywords = "pdf security, client-side processing, sandboxed pdf, browser compilation, pdf.js scales, rasterize pdf png, compress file sizes";
        type = "article";

        schemaJson = {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": article.title,
          "description": article.excerpt,
          "author": {
            "@type": "Person",
            "name": "Aditya Sharma"
          },
          "publisher": {
            "@type": "Organization",
            "name": "PDFQuick",
            "logo": {
              "@type": "ImageObject",
              "url": "https://pdfquick-tools.web.app/logo.png"
            }
          },
          "url": `https://pdfquick-tools.web.app/#/blog/${article.slug}`,
          "mainEntityOfPage": `https://pdfquick-tools.web.app/#/blog/${article.slug}`
        };
      }
    } else {
      // General Static Pages Profile
      switch (cleanPath) {
        case "about":
          title = "About Us - 100% Client-Side Private PDF Management | PDFQuick";
          description = "Discover the technology behind PDFQuick. We build high-throughput tools that keep your files entirely off public clouds, allowing secure localized processing.";
          keywords = "about pdfquick, offline pdf compiler, privacy first pdf, browser sandbox, javascript file processor";
          break;
        case "privacy":
          title = "Privacy Policy - Continuous Zero-Data Storage Pledge | PDFQuick";
          description = "We offer absolute security. Your files are processed entirely in browser memory (RAM) and are never transmitted to any external server or network endpoint.";
          keywords = "zero-data pdf, privacy-first, offline conversion privacy, secure documents";
          break;
        case "terms":
          title = "Terms of Service - Safe, Unlimited & Compliant Offline Tools | PDFQuick";
          description = "Read standard licensing terms for PDFQuick. Free, unlimited client-side utility platforms without sign-on, storage cookies, or tracking tags.";
          break;
        case "contact":
          title = "Contact Support & Feedback Inquiry Desk | PDFQuick";
          description = "Have feedback or integration questions regarding our secure, open-source offline PDF tools? Connect with the engineering team at PDFQuick.";
          break;
        case "blog":
          title = "PDFQuick Educational Blog - Security & Optimization Insights";
          description = "Read helpful articles on standard sandboxing compliance, raster scales, vector coordinates, metadata pruning, and other document design tutorials.";
          keywords = "pdf blog, security guides, pdf size optimization, metadata pruning, layout styling";
          break;
        default:
          // Homepage
          schemaJson = {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "@id": "https://pdfquick-tools.web.app/",
            "name": "PDFQuick",
            "url": "https://pdfquick-tools.web.app/",
            "description": "Free Online PDF Tools — Fast, Easy, Secure. Merge, split, rotate, compress, repair, protect, convert, and edit PDFs entirely client-side.",
            "applicationCategory": "BusinessApplication",
            "operatingSystem": "All browsers",
            "offers": {
              "@type": "Offer",
              "price": "0.00",
              "priceCurrency": "USD"
            }
          };
          break;
      }
    }

    // 2. Perform DOM Injection Updates
    document.title = title;

    // Description Meta update
    let descMeta = document.querySelector('meta[name="description"]');
    if (!descMeta) {
      descMeta = document.createElement("meta");
      descMeta.setAttribute("name", "description");
      document.head.appendChild(descMeta);
    }
    descMeta.setAttribute("content", description);

    // Keywords Meta update
    let kwMeta = document.querySelector('meta[name="keywords"]');
    if (!kwMeta) {
      kwMeta = document.createElement("meta");
      kwMeta.setAttribute("name", "keywords");
      document.head.appendChild(kwMeta);
    }
    kwMeta.setAttribute("content", keywords);

    // Open Graph OG Title update
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement("meta");
      ogTitle.setAttribute("property", "og:title");
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute("content", title);

    // Open Graph OG Description update
    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (!ogDesc) {
      ogDesc = document.createElement("meta");
      ogDesc.setAttribute("property", "og:description");
      document.head.appendChild(ogDesc);
    }
    ogDesc.setAttribute("content", description);

    // Dynamic Canonical Link update
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    const slugRef = cleanPath ? `#/${cleanPath}` : "";
    canonical.setAttribute("href", `https://pdfquick-tools.web.app/${slugRef}`);

    // Dynamic Structured Data injection (Schema JSON-LD)
    const oldSchemaScript = document.getElementById("seo-schema-script");
    if (oldSchemaScript) {
      oldSchemaScript.remove();
    }

    if (schemaJson) {
      const script = document.createElement("script");
      script.id = "seo-schema-script";
      script.type = "application/ld+json";
      script.innerHTML = JSON.stringify(schemaJson);
      document.head.appendChild(script);
    }
  }, [currentPath]);

  return null; // Side-effect matching component
}
