import React, { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronDown, ChevronRight, File } from "lucide-react";
import { TOOLS, TOOL_GROUPS } from "../types";

interface HeaderProps {
  currentPath: string;
  navigate: (path: string) => void;
}

export function Header({ currentPath, navigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [allToolsDropdownOpen, setAllToolsDropdownOpen] = useState(false);
  
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setAllToolsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleToolClick = (toolId: string) => {
    navigate(toolId);
    setAllToolsDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 shadow-xs" id="main-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={() => navigate("")}
              className="flex items-center gap-2 group cursor-pointer focus:outline-none"
              id="header-logo"
            >
              <div className="bg-red-500 text-white p-1.5 rounded-lg group-hover:scale-105 transition-transform">
                <File className="w-6 h-6 fill-white/10" />
              </div>
              <span className="text-xl font-bold tracking-tight text-red-500">
                PDF<span className="text-gray-900 group-hover:text-red-500 transition-colors">Quick</span>
              </span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6" id="desktop-nav">
            <button
              onClick={() => navigate("")}
              className={`text-sm font-medium transition-colors cursor-pointer ${
                currentPath === "" ? "text-red-500 font-semibold" : "text-gray-700 hover:text-red-500"
              }`}
            >
              Home
            </button>

            {/* Mega Dropdown for All Tools */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setAllToolsDropdownOpen(!allToolsDropdownOpen)}
                className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-red-500 transition-colors cursor-pointer focus:outline-none"
                id="all-tools-dropdown-trigger"
              >
                All Tools
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${allToolsDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Mega Dropdown Menu */}
              {allToolsDropdownOpen && (
                <div className="absolute right-1/2 translate-x-1/2 mt-2 w-[680px] bg-white rounded-2xl shadow-xl border border-gray-100 p-6 grid grid-cols-3 gap-6 animate-fade-in">
                  {TOOL_GROUPS.map((group) => {
                    const groupTools = TOOLS.filter((t) => t.group === group.id);
                    return (
                      <div key={group.id} className="flex flex-col gap-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 border-b border-gray-100 pb-1 mb-1">
                          {group.name}
                        </h4>
                        <ul className="flex flex-col gap-1">
                          {groupTools.map((tool) => (
                            <li key={tool.id}>
                              <button
                                onClick={() => handleToolClick(tool.id)}
                                className="w-full text-left text-xs text-gray-600 hover:text-red-500 hover:bg-red-50/50 px-2 py-1.5 rounded-lg transition-colors cursor-pointer font-medium flex items-center justify-between group/item"
                              >
                                <span>{tool.name}</span>
                                <ChevronRight className="w-3 h-3 text-transparent group-hover/item:text-red-500 transition-colors" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              onClick={() => navigate("about")}
              className={`text-sm font-medium transition-colors cursor-pointer ${
                currentPath === "about" ? "text-red-500 font-semibold" : "text-gray-700 hover:text-red-500"
              }`}
            >
              About
            </button>

            <button
              onClick={() => navigate("blog")}
              className={`text-sm font-medium transition-colors cursor-pointer ${
                currentPath === "blog" ? "text-red-500 font-semibold" : "text-gray-700 hover:text-red-500"
              }`}
            >
              Blog
            </button>

            <button
              onClick={() => navigate("contact")}
              className={`text-sm font-medium transition-colors cursor-pointer ${
                currentPath === "contact" ? "text-red-500 font-semibold" : "text-gray-700 hover:text-red-500"
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Quick Start CTA Button on Header */}
          <div className="hidden md:block">
            <button
              onClick={() => navigate("merge-pdf")}
              className="inline-flex items-center px-4 py-2 text-sm font-semibold rounded-lg bg-red-500 text-white hover:bg-red-600 shadow-xs hover:shadow-md transition-all cursor-pointer"
            >
              Merge Files
            </button>
          </div>

          {/* Mobile hamburger menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-700 rounded-lg focus:outline-none cursor-pointer"
              id="mobile-hamburger-btn"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white animate-slide-down" id="mobile-drawer">
          <div className="px-4 pt-2 pb-6 space-y-4">
            <button
              onClick={() => { navigate(""); setMobileMenuOpen(false); }}
              className={`block w-full text-left py-2 font-medium ${currentPath === "" ? "text-red-500" : "text-gray-700"}`}
            >
              Home
            </button>
            <button
              onClick={() => { navigate("about"); setMobileMenuOpen(false); }}
              className={`block w-full text-left py-2 font-medium ${currentPath === "about" ? "text-red-500" : "text-gray-700"}`}
            >
              About
            </button>
            <button
              onClick={() => { navigate("blog"); setMobileMenuOpen(false); }}
              className={`block w-full text-left py-2 font-medium ${currentPath === "blog" ? "text-red-500" : "text-gray-700"}`}
            >
              Blog
            </button>
            <button
              onClick={() => { navigate("contact"); setMobileMenuOpen(false); }}
              className={`block w-full text-left py-2 font-medium ${currentPath === "contact" ? "text-red-500" : "text-gray-700"}`}
            >
              Contact
            </button>

            {/* Mobile Categories Accordion block */}
            <div className="pt-2 border-t border-gray-100">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1 mb-2">
                All PDF Tools
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {TOOLS.map((tool) => (
                  <button
                    key={tool.id}
                    onClick={() => handleToolClick(tool.id)}
                    className="text-left text-xs py-1.5 px-2 hover:bg-red-50 hover:text-red-500 rounded-lg text-gray-600 transition-colors"
                  >
                    {tool.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
