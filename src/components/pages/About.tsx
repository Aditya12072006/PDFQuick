import React from "react";
import { ShieldCheck, Zap, Heart, EyeOff } from "lucide-react";

export function About() {
  return (
    <article className="max-w-4xl mx-auto px-4 py-12" id="about-page">
      <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-950 mb-4">
        About PDFQuick — Free Online PDF Tools
      </h1>
      
      <p className="text-base md:text-lg text-gray-650 leading-relaxed mb-6">
        Welcome to <strong>PDFQuick</strong>, your premier destination for completely free, lightning-fast, and secure client-side document processing workspace. Inspired by popular utilities like iLovePDF, we identified a crucial gap in modern digital workspaces: absolute data privacy. Under typical workflows, file conversions require transporting sensitive PDFs across external servers—introducing transmission pipelines and privacy vulnerabilities. PDFQuick offers a completely client-centric ecosystem where your documents are compiled directly in your secure local browser.
      </p>

      {/* Grid Features */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 my-10">
        <div className="bg-red-50/50 border border-red-100 p-6 rounded-2xl">
          <EyeOff className="w-6 h-6 text-red-500 mb-2" />
          <h3 className="text-sm font-bold text-gray-950 uppercase tracking-wider mb-1">
            Absolute Privacy
          </h3>
          <p className="text-xs text-gray-600 leading-relaxed">
            Your records never leave your browser sandbox. All conversions (including heavy compilations) run entirely offline.
          </p>
        </div>
        <div className="bg-red-50/50 border border-red-100 p-6 rounded-2xl">
          <Zap className="w-6 h-6 text-red-500 mb-2" />
          <h3 className="text-sm font-bold text-gray-950 uppercase tracking-wider mb-1">
            Blazing Performance
          </h3>
          <p className="text-xs text-gray-600 leading-relaxed">
            By avoiding large network upload overheads, files compile in milliseconds—making your workflows fast and agile.
          </p>
        </div>
        <div className="bg-red-50/50 border border-red-100 p-6 rounded-2xl">
          <ShieldCheck className="w-6 h-6 text-red-500 mb-2" />
          <h3 className="text-sm font-bold text-gray-950 uppercase tracking-wider mb-1">
            Zero Installations
          </h3>
          <p className="text-xs text-gray-600 leading-relaxed">
            No registration keys, no monthly fees, and no native setups. PDFQuick delivers web efficiency in a click.
          </p>
        </div>
      </section>

      <div className="prose prose-red text-sm text-gray-600 leading-relaxed max-w-none space-y-4">
        <h2 className="text-xl font-bold text-gray-950 pt-4">Our Technical Backbone</h2>
        <p>
          Leveraging standard web technologies like <code>pdf-lib</code>, <code>jsPDF</code>, and <code>PDF.js</code>, our processing suite compiles complex elements like text stream rotations, metadata consolidation, and page indexing patterns client-side. We utilize advanced memory buffers to secure pristine page formatting and absolute grid resolutions without relying on cloud computation servers.
        </p>

        <h2 className="text-xl font-bold text-gray-950 pt-4">Why Trust PDFQuick?</h2>
        <p>
          Unlike alternative SaaS builders that analyze user telemetry, PDFQuick operates on flat client states. We never read private metadata, look at confidential tables, or store log files. Your security is our architectural mandate. We believe software should be helpful, honest, and humble.
        </p>
      </div>
    </article>
  );
}
