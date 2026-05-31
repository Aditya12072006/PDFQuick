import React from "react";
import { FileText } from "lucide-react";

export function Terms() {
  return (
    <article className="max-w-4xl mx-auto px-4 py-12" id="terms-page">
      <div className="flex items-center gap-3 mb-4">
        <div className="bg-red-500 text-white p-2 rounded-xl">
          <FileText className="w-6 h-6 border-none" />
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-950">
          Terms of Service
        </h1>
      </div>

      <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-6">
        Latest Revision: May 2026
      </p>

      <div className="prose prose-red text-sm text-gray-600 leading-relaxed space-y-5">
        <p>
          By accessing and using the free conversion products offered by <strong>PDFQuick</strong>, you agree to comply with the rules defined in these Terms of Service.
        </p>

        <h2 className="text-lg font-bold text-gray-950 pt-2 border-b border-gray-150 pb-1">
          1. Free License & Fair Use
        </h2>
        <p>
          PDFQuick grants you a personal, worldwide, royalty-free, non-commercial, and non-assignable license to run our utility converters in your browser. You may not bundle our libraries, script conversions programmatically inside bulk loops, or replicate our source layout interface.
        </p>

        <h2 className="text-lg font-bold text-gray-950 pt-2 border-b border-gray-150 pb-1">
          2. No Liability & "As-Is" Status
        </h2>
        <p>
          Since PDFQuick processes elements completely on your local client device without charging financial subscription fees, we provide our tool suite on an <strong>"As-Is"</strong> and <strong>"As-Available"</strong> baseline. We make no warranty that our algorithms are completely error-free or that document formatting is retained uniformly across legacy formats. We are not liable for files corrupted, page leaks, or memory allocation overflows on your device.
        </p>

        <h2 className="text-lg font-bold text-gray-950 pt-2 border-b border-gray-150 pb-1">
          3. Absolute Secure Workflows
        </h2>
        <p>
          PDFQuick has zero capability to archive, duplicate, or inspect your private sheets. However, users are strictly responsible for maintaining local security on their personal workstations when processing documents containing highly sensitive data.
        </p>
      </div>
    </article>
  );
}
