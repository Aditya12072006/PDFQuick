import React from "react";
import {
  Combine,
  Scissors,
  RotateCw,
  Trash2,
  ArrowUpDown,
  FileText,
  FileSpreadsheet,
  Code,
  FileImage,
  Image,
  FileCode,
  Minimize2,
  Wrench,
  Lock,
  Unlock,
  Sparkles,
  Hash,
  PenTool,
  Image as ImageIcon
} from "lucide-react";
import { ToolMetadata } from "../types";

const iconsMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Combine,
  Scissors,
  RotateCw,
  Trash2,
  ArrowUpDown,
  FileText,
  FileSpreadsheet,
  Code,
  FileImage,
  Image,
  FileCode,
  Minimize2,
  Wrench,
  Lock,
  Unlock,
  Sparkles,
  Hash,
  PenTool,
  ImageInline: ImageIcon
};

interface ToolCardProps {
  tool: ToolMetadata;
  onClick: (slug: string) => void;
  key?: string;
}

export function ToolCard({ tool, onClick }: ToolCardProps) {
  // Select icon fallback cleanly
  const IconComponent = iconsMap[tool.iconName] || FileText;

  return (
    <button
      id={`tool-card-${tool.id}`}
      onClick={() => onClick(tool.id)}
      className="group relative flex flex-col justify-start text-left bg-white p-6 rounded-2xl border border-gray-100 shadow-xs hover:shadow-md hover:border-red-500 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
    >
      {/* Decorative vertical gradient strip on hover */}
      <div className="absolute top-0 left-0 w-full h-1.5 bg-transparent group-hover:bg-red-500 rounded-t-2xl transition-colors duration-300" />
      
      <div className="flex items-center gap-4 mb-3">
        <div className="p-3 bg-red-50 rounded-xl group-hover:bg-red-500 group-hover:text-white text-red-500 transition-colors duration-300">
          <IconComponent className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-semibold text-gray-950 tracking-tight leading-snug">
          {tool.name}
        </h3>
      </div>
      
      <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed flex-grow">
        {tool.shortDescription}
      </p>

      <div className="mt-4 flex items-center text-xs font-semibold text-red-500 group-hover:text-red-700 transition-colors">
        <span>Use Tool</span>
        <span className="ml-1 group-hover:translate-x-1 transition-transform duration-250">→</span>
      </div>
    </button>
  );
}
