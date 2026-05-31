import React from "react";
import { Lock } from "lucide-react";

export function Privacy() {
  return (
    <article className="max-w-4xl mx-auto px-4 py-12" id="privacy-page">
      <div className="flex items-center gap-3 mb-4">
        <div className="bg-red-500 text-white p-2 rounded-xl">
          <Lock className="w-6 h-6 border-none" />
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-950">
          Privacy Policy
        </h1>
      </div>

      <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-6">
        Latest Revision: May 2026
      </p>

      <div className="prose prose-red text-sm text-gray-600 leading-relaxed space-y-5">
        <p>
          At <strong>PDFQuick</strong>, the security and privacy of your critical or confidential files are our primary mandate. This Privacy Policy documents our strict data processing workflow and outlines our commitments to user privacy.
        </p>

        <h2 className="text-lg font-bold text-gray-950 pt-2 border-b border-gray-150 pb-1">
          1. Absolute Client-Side Policy
        </h2>
        <p>
          PDFQuick runs completely client-side in your active browser window sandbox. We <strong>do not upload</strong>, stream, copy, process, or persist any of your document files (such as PDFs, Word files, Excel spreadsheets, or JPG pictures) on external cloud servers. All conversions, compilations, parsing, compression, and mathematical processes happen exclusively within your active local computer memory.
        </p>

        <h2 className="text-lg font-bold text-gray-950 pt-2 border-b border-gray-150 pb-1">
          2. No File Telemetry or Logs
        </h2>
        <p>
          We do not log file names, file sizes, structure hierarchies, page lengths, metadata tags, or any other properties of documents processed. Your datasets never cross our network boundary; hence, it is physically impossible for us or third parties to intercept your documentation workflow.
        </p>

        <h2 className="text-lg font-bold text-gray-950 pt-2 border-b border-gray-150 pb-1">
          3. Browser Local Storage & States
        </h2>
        <p>
          Some of our user preference items (like slate layouts or selected tool configurations) are saved locally using standard client-side <code>localStorage</code> buffers for your convenience. You can purge this at any time by clearing your browser cache.
        </p>

        <h2 className="text-lg font-bold text-gray-950 pt-2 border-b border-gray-150 pb-1">
          4. AdSense Cookie Disclosures
        </h2>
        <p>
          Our application displays Google AdSense advertising spaces to fund web maintenance costs. Advertisers may serve cookie profiles or read analytics coordinates to serve personalized advertisements. You can adjust your cookie consent controls in your standard browser settings.
        </p>
      </div>
    </article>
  );
}
