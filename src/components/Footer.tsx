import React from "react";
import { File, Inbox, Heart } from "lucide-react";
import { TOOL_GROUPS, TOOLS } from "../types";

interface FooterProps {
  navigate: (path: string) => void;
}

export function Footer({ navigate }: FooterProps) {
  return (
    <footer className="bg-gray-950 text-gray-400 border-t border-gray-900" id="main-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Main Columns Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 pb-12 border-b border-gray-900">
          {/* Brand/About Col */}
          <div className="col-span-2 flex flex-col gap-4">
            <button
              onClick={() => navigate("")}
              className="flex items-center gap-2 text-left self-start focus:outline-none cursor-pointer"
            >
              <div className="bg-red-500 text-white p-1 rounded-lg">
                <File className="w-5 h-5" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                PDF<span className="text-red-500">Quick</span>
              </span>
            </button>
            <p className="text-sm text-gray-500 leading-relaxed max-w-sm">
              Free online PDF tools. Fast, secure, and fully client-side. Convert, split, merge, optimize, and edit your documents directly in your secure browser sandbox.
            </p>
            <div className="flex items-center gap-2 mt-2 bg-red-950/20 text-red-400 border border-red-900/40 rounded-lg px-3 py-1.5 text-xs self-start font-medium">
              <Inbox className="w-4 h-4 text-red-500" />
              <span>Your files never leave your browser</span>
            </div>
          </div>

          {/* Categories Columns */}
          {TOOL_GROUPS.slice(0, 3).map((group) => {
            const groupTools = TOOLS.filter((t) => t.group === group.id);
            return (
              <div key={group.id} className="flex flex-col gap-3">
                <h4 className="text-xs font-bold tracking-widest text-white uppercase">
                  {group.name}
                </h4>
                <ul className="flex flex-col gap-2">
                  {groupTools.map((tool) => (
                    <li key={tool.id}>
                      <button
                        onClick={() => navigate(tool.id)}
                        className="text-xs text-gray-400 hover:text-red-500 transition-colors cursor-pointer text-left"
                      >
                        {tool.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}

          {/* Final Col (Legal, Company, Group 4/5/6 summarized) */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold tracking-widest text-white uppercase">
              Company & Legal
            </h4>
            <ul className="flex flex-col gap-2">
              <li>
                <button
                  onClick={() => navigate("about")}
                  className="text-xs text-gray-400 hover:text-red-500 transition-colors cursor-pointer text-left"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("blog")}
                  className="text-xs text-gray-400 hover:text-red-500 transition-colors cursor-pointer text-left"
                >
                  SEO Blog
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("contact")}
                  className="text-xs text-gray-400 hover:text-red-500 transition-colors cursor-pointer text-left"
                >
                  Contact Form
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("privacy")}
                  className="text-xs text-gray-400 hover:text-red-500 transition-colors cursor-pointer text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("terms")}
                  className="text-xs text-gray-400 hover:text-red-500 transition-colors cursor-pointer text-left"
                >
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom copyright block */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div>
            &copy; {new Date().getFullYear()} PDFQuick. All rights preserved. Built client-side for absolute privacy.
          </div>
          <div className="flex items-center gap-1.5">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 animate-pulse" />
            <span>natively in React</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
