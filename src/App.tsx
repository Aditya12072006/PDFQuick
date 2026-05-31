/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Search, Compass, Eye, ShieldCheck, RefreshCcw } from "lucide-react";

import { TOOLS, TOOL_GROUPS, ToolMetadata } from "./types";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { ToolCard } from "./components/ToolCard";
import { AdBanner } from "./components/AdBanner";
import { ToolRunner } from "./components/ToolRunner";

// Page Imports
import { About } from "./components/pages/About";
import { Privacy } from "./components/pages/Privacy";
import { Terms } from "./components/pages/Terms";
import { Contact } from "./components/pages/Contact";
import { Blog } from "./components/pages/Blog";
import { SEOManager } from "./components/SEOManager";

export default function App() {
  const [currentPath, setCurrentPath] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  // Sync state with url hash
  useEffect(() => {
    function handleHashChange() {
      const hash = window.location.hash;
      const cleanPath = hash.replace(/^#\/?/, "");
      setCurrentPath(cleanPath);
      // Reset scroll position on hash paths shifts
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    // Set initial route based on hash state
    handleHashChange();

    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const navigate = (path: string) => {
    window.location.hash = path ? `/${path}` : "/";
  };

  // Find tool according to current route
  const currentTool = TOOLS.find((t) => t.id === currentPath);

  // Filter tools on search lookup query
  const filteredTools = TOOLS.filter((tool) => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return true;
    return (
      tool.name.toLowerCase().includes(query) ||
      tool.description.toLowerCase().includes(query) ||
      tool.shortDescription.toLowerCase().includes(query)
    );
  });

  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col justify-between selection:bg-red-500 selection:text-white" id="pdfquick-root">
      <SEOManager currentPath={currentPath} />

      {/* Navbar Header banner */}
      <Header currentPath={currentPath} navigate={navigate} />

      {/* Main Body */}
      <div className="flex-grow">
        {currentTool ? (
          /* Tool View Mode */
          <ToolRunner tool={currentTool} navigate={navigate} />
        ) : (
          /* Main Page Routes */
          (() => {
            if (currentPath === "blog" || currentPath.startsWith("blog/")) {
              const slug = currentPath.substring(5); // pulls the slug from "blog/" or ""
              return <Blog articleSlug={slug} navigate={navigate} />;
            }
            switch (currentPath) {
              case "about":
                return <About />;
              case "privacy":
                return <Privacy />;
              case "terms":
                return <Terms />;
              case "contact":
                return <Contact />;
              default:
                return (
                  /* Primary Homepage view */
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="homepage-workspace">
                    {/* Hero Jumbotron Section */}
                    <section className="text-center max-w-4xl mx-auto mb-16" id="homepage-hero">
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-50/80 border border-red-100 rounded-full text-red-500 text-xs font-semibold mb-4 cursor-default">
                        <ShieldCheck className="w-4 h-4 text-red-500" />
                        <span>100% Client-Side Processing</span>
                      </div>
                      <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-gray-900 leading-[1.1]">
                        Free Online PDF Tools — <br />
                        <span className="text-red-500 relative inline-block">
                          Fast, Easy, Secure
                          <span className="absolute bottom-1 left-0 w-full h-2 bg-red-100 -z-1" />
                        </span>
                      </h1>
                      <p className="mt-6 text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Merge, split, rotate, compress, convert, protect, and edit PDF files in seconds. Your secure files never leave your browser sandbox.
                      </p>

                      {/* Fast search engine layout query box */}
                      <div className="mt-8 max-w-lg mx-auto relative group" id="tools-search-box">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400 group-focus-within:text-red-500 transition-colors">
                          <Search className="w-5 h-5" />
                        </div>
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Type keyword (e.g. Merge, Convert, Compress)..."
                          className="w-full text-sm placeholder-gray-400 bg-white border border-gray-100 shadow-xs focus:ring-4 focus:ring-red-100 focus:border-red-500 px-5 py-3.5 pl-11 rounded-2xl focus:outline-none transition-all duration-300"
                        />
                        {searchQuery && (
                          <button
                            onClick={() => setSearchQuery("")}
                            className="absolute inset-y-0 right-0 pr-4 flex items-center text-xs font-semibold text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                          >
                            Reset
                          </button>
                        )}
                      </div>
                    </section>

                    {/* Primary Portal Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                      {/* Left Main tools list */}
                      <div className="lg:col-span-3 flex flex-col gap-12">
                        {TOOL_GROUPS.map((group) => {
                          const groupTools = filteredTools.filter((t) => t.group === group.id);
                          if (groupTools.length === 0) return null;
                          return (
                            <section key={group.id} id={`group-section-${group.id}`} className="scroll-mt-20">
                              {/* Category Header */}
                              <div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-2">
                                <Compass className="w-5 h-5 text-red-500" />
                                <h2 className="text-xl font-extrabold text-gray-950 uppercase tracking-wider">
                                  {group.name}
                                </h2>
                              </div>

                              {/* Tools grid */}
                              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                                {groupTools.map((tool) => (
                                  <ToolCard
                                    key={tool.id}
                                    tool={tool}
                                    onClick={(slug) => navigate(slug)}
                                  />
                                ))}
                              </div>
                            </section>
                          );
                        })}

                        {/* Search No Results Case */}
                        {filteredTools.length === 0 && (
                          <div className="text-center py-16 bg-white border border-dashed border-gray-200 rounded-3xl" id="search-none-results">
                            <Compass className="w-10 h-10 text-gray-300 mx-auto mb-3 animate-pulse" />
                            <h3 className="text-base font-bold text-gray-950">No tools found matching "{searchQuery}"</h3>
                            <button
                              onClick={() => setSearchQuery("")}
                              className="text-xs font-semibold text-red-500 hover:text-red-700 underline mt-2.5 cursor-pointer"
                            >
                              Check complete directory
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Right AdSense Sidebar Column of home section */}
                      <aside className="lg:col-span-1">
                        <AdBanner slot="sidebar" />
                        
                        {/* Highlights trust panel */}
                        <div className="bg-red-500 text-white rounded-2xl p-6 mt-6 shadow-sm border border-red-600 relative overflow-hidden flex flex-col gap-4">
                          <h3 className="text-base font-bold tracking-tight">
                            Safe & Compliant
                          </h3>
                          <p className="text-xs leading-relaxed text-red-50">
                            PDFQuick reads stream blocks entirely in memory buffers, skipping any cloud-based upload pipelines. Clean, reliable compliance, guaranteed.
                          </p>
                          <div className="flex items-center gap-1 bg-red-650/40 border border-red-400/20 text-xs text-red-105 font-medium rounded-lg px-2.5 py-1 self-start">
                            <Eye className="w-3.5 h-3.5" />
                            <span>100% Privacy</span>
                          </div>
                        </div>
                      </aside>
                    </div>
                  </div>
                );
            }
          })()
        )}
      </div>

      {/* Footer link index mapping */}
      <Footer navigate={navigate} />
    </div>
  );
}
