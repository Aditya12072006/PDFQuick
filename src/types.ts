export interface FAQItem {
  question: string;
  answer: string;
}

export interface ToolMetadata {
  id: string; // e.g. "merge-pdf"
  name: string;
  group: string;
  description: string;
  shortDescription: string;
  iconName: string; // Lucide icon mapping name
  steps: string[];
  faqs: FAQItem[];
  supportedTypes: string; // e.g. ".pdf", "image/*", ".docx", ".xlsx"
}

export const TOOL_GROUPS = [
  { id: "organize", name: "Organize PDF", color: "text-red-650" },
  { id: "convert-to", name: "Convert to PDF", color: "text-blue-600" },
  { id: "convert-from", name: "Convert from PDF", color: "text-green-600" },
  { id: "optimize", name: "Optimize", color: "text-amber-500" },
  { id: "security", name: "Security", color: "text-emerald-600" },
  { id: "edit", name: "Edit PDF", color: "text-purple-600" },
];

export const TOOLS: ToolMetadata[] = [
  {
    id: "merge-pdf",
    name: "Merge PDF",
    group: "organize",
    description: "Combine multiple PDF files into a single, cohesive document. Drag and drop to rearrange files as needed.",
    shortDescription: "Combine multiple PDF files in any order.",
    iconName: "Combine",
    supportedTypes: ".pdf",
    steps: [
      "Select or drag & drop two or more PDF files into the upload zone.",
      "Rearrange the file cards to set the desired page order.",
      "Click 'Merge PDF' to join and download your new continuous PDF."
    ],
    faqs: [
      {
        question: "Is there a limit to how many files I can merge?",
        answer: "No, PDFQuick allows you to merge as many standard files as you need, entirely in the browser up to browser memory limits."
      },
      {
        question: "Does merging PDFs compromise original formatting?",
        answer: "No, PDFQuick preserves exact fonts, hyperlinked targets, vectors, forms, and formatting intact during structural combination."
      },
      {
        question: "Are my files uploaded or stored on any server?",
        answer: "Absolutely not. All computations occur client-side in your local browser sandbox. Your private records never reach our servers."
      },
      {
        question: "Can I merge password-protected PDFs?",
        answer: "You will need to unlock them first using our 'Unlock PDF' tool before merging, as encryption blocks page combining operations."
      }
    ]
  },
  {
    id: "split-pdf",
    name: "Split PDF",
    group: "organize",
    description: "Extract specific page intervals, range groups, or separate every single page into distinct PDFs.",
    shortDescription: "Divide PDF by page range or extract pages.",
    iconName: "Scissors",
    supportedTypes: ".pdf",
    steps: [
      "Upload your PDF and review the reported page totals.",
      "Declare your desired split range (e.g., 1-3, 5) or choose full page separation.",
      "Process and download a zip file containing the isolated documents."
    ],
    faqs: [
      {
        question: "Can I extract specific non-sequential pages?",
        answer: "Yes, you can input exact target page coordinates, such as '1,3,5-8' to isolate custom pages."
      },
      {
        question: "Is the splitting process fast?",
        answer: "Yes, because it runs entirely in your active browser window, file parsing is near-instant without network bottleneck latency."
      },
      {
        question: "Does splitting decrease page quality?",
        answer: "Not at all. The underlying page streams are extracted directly without re-compression, securing original pixel resolutions."
      },
      {
        question: "What is the maximum file size I can split?",
        answer: "PDFQuick handles PDF files of virtually any typical client size, though browsers may warn on records exceeding 100MB."
      }
    ]
  },
  {
    id: "rotate-pdf",
    name: "Rotate PDF",
    group: "organize",
    description: "Rotate specific or all pages of a PDF clockwise by 90, 180, or 270 degrees in high fidelity.",
    shortDescription: "Rotate PDF pages clockwise by 90/180/270 degrees.",
    iconName: "RotateCw",
    supportedTypes: ".pdf",
    steps: [
      "Upload your PDF file to the browser.",
      "Choose a custom rotational increment: 90°, 180°, or 270° clockwise.",
      "Apply the turns and instantly download your corrected document."
    ],
    faqs: [
      {
        question: "Can I rotate only selected index pages?",
        answer: "Yes, you can apply orientation rotation parameters either to the entire file globally or choose to pivot specific target pages."
      },
      {
        question: "Will the rotation change the text aspect ratio?",
        answer: "No, standard visual scales and embedded text metrics are adjusted uniformly so layout renders identically on monitors."
      },
      {
        question: "Can I rotate multiple PDF files simultaneously?",
        answer: "You can process your files sequentially. Since this happens client-side, the workflow takes only seconds per record."
      }
    ]
  },
  {
    id: "remove-pages",
    name: "Remove Pages",
    group: "organize",
    description: "Visually select or specify page indices to exclude from your PDF, leaving a clean resulting document.",
    shortDescription: "Delete unwanted pages from your document.",
    iconName: "Trash2",
    supportedTypes: ".pdf",
    steps: [
      "Select and open the source PDF inside the workspace.",
      "Specify targeted page indices or specific ranges to strip out.",
      "Click 'Remove Pages' and download the streamlined PDF cleanly."
    ],
    faqs: [
      {
        question: "Can I remove multiple page indices in one action?",
        answer: "Absolutely. You can specify a comma-separated query pattern like '2, 4, 8-12' to delete elements."
      },
      {
        question: "Does the size of the PDF reduce when pages are deleted?",
        answer: "Yes. PDFQuick purges obsolete page definitions instantly, thereby shrinking overall file size proportionally."
      },
      {
        question: "Can I undo a page removal?",
        answer: "Since your original source document is cached intact inside your local browser memory, you can simply upload it again or adjust parameters."
      }
    ]
  },
  {
    id: "reorder-pages",
    name: "Reorder Pages",
    group: "organize",
    description: "Rearrange the layout structure of your document by shifting pages using intuitive index inputs or direct controls.",
    shortDescription: "Rearrange the sheet ordering of your PDF pages.",
    iconName: "ArrowUpDown",
    supportedTypes: ".pdf",
    steps: [
      "Upload your PDF and visualize the list of sheets.",
      "Input your new sequence pattern (e.g. '3, 2, 1, 4' to swap elements).",
      "Confirm the structural re-index and download the updated PDF."
    ],
    faqs: [
      {
        question: "Can I duplicate specific pages while reordering?",
        answer: "Yes, repeating an index key in your custom input sequence (like '1,1,2,3') will duplicate pages into the output PDF."
      },
      {
        question: "Is there a visual preview of sheet thumbnails?",
        answer: "Yes, you can edit numeric sequence layouts directly using our index list input tracker."
      },
      {
        question: "Will hyperlinks break after sheets are reordered?",
        answer: "Document level dynamic links are preserved perfectly. Internal cross-references are adapted automatically."
      }
    ]
  },
  {
    id: "jpg-to-pdf",
    name: "JPG to PDF",
    group: "convert-to",
    description: "Convert.jpg, .png, and popular vector images into custom grid PDF files in seconds.",
    shortDescription: "Convert JPG, PNG, or other images to PDF.",
    iconName: "ImageInline", // Custom mapping inside ToolCard/Header
    supportedTypes: "image/*",
    steps: [
      "Select and upload one or more image files (.jpg, .jpeg, .png).",
      "Adjust options to fit layout scales or margins if desired.",
      "Initiate 'Generate PDF' to merge images into a ready PDF portfolio."
    ],
    faqs: [
      {
        question: "Can I combine images of mixed sizes?",
        answer: "Yes, PDFQuick wraps each unique source image frame into its own dedicated PDF sheet adjusting boundaries dynamically."
      },
      {
        question: "What image formats are supported?",
        answer: "We support PNG, JPG, JPEG, and generic web image standards safely client-side."
      },
      {
        question: "Does it lower image pixel resolution?",
        answer: "Absolutely not. We place raw picture bitstreams within modern PDF object layouts which preserves full pixel dimensions."
      }
    ]
  },
  {
    id: "word-to-pdf",
    name: "Word to PDF",
    group: "convert-to",
    description: "Convert Word documents (.docx format) to clean, readable PDF transcripts purely client-side.",
    shortDescription: "Convert .docx Word records to standard PDF.",
    iconName: "FileText",
    supportedTypes: ".docx",
    steps: [
      "Upload your target Microsoft Word file (.docx format).",
      "Mammoth.js parses layout components, fonts, tables, and paragraphs.",
      "Review the parsed outputs and generate a standard downloadable PDF."
    ],
    faqs: [
      {
        question: "Is Mammoth.js 100% accurate for custom layouts?",
        answer: "Mammoth focuses on extracting raw semantic headers, paragraphs, and tables cleanly to prevent visual mess."
      },
      {
        question: "Can I upload old .doc format records?",
        answer: "Our modern client workflow is tuned for secure XML-based standard templates (.docx). Convert older files to .docx first!"
      },
      {
        question: "Are files sent to any external server during conversion?",
        answer: "No. Conversion occurs in your browser. Complete privacy is guaranteed."
      }
    ]
  },
  {
    id: "excel-to-pdf",
    name: "Excel to PDF",
    group: "convert-to",
    description: "Convert Excel sheets (.xlsx documents) to structured, neat, and highly readable table templates on PDF pages.",
    shortDescription: "Convert .xlsx spreadsheets to PDF records.",
    iconName: "FileSpreadsheet",
    supportedTypes: ".xlsx",
    steps: [
      "Select your local Excel workbook (.xlsx format) to analyze.",
      "The reader parses tabular datasets and formats grid rows.",
      "Export directly to a perfectly compiled PDF document sheet."
    ],
    faqs: [
      {
        question: "Does it convert charts and custom graphics?",
        answer: "Our engine converts tabular rows and text datasets cleanly into crisp searchable tables."
      },
      {
        question: "Does it support multi-sheet workbooks?",
        answer: "Yes, our workbook reader captures data rows across tabs, indexing them cleanly."
      },
      {
        question: "What if my sheets are exceptionally wide?",
        answer: "Dynamic grids automatically align to landscape layouts to secure columns from cutting off."
      }
    ]
  },
  {
    id: "html-to-pdf",
    name: "HTML to PDF",
    group: "convert-to",
    description: "Paste raw HTML scripts or write markdown to render crisp visual PDF vector grids.",
    shortDescription: "Parse raw HTML code segments straight to PDF.",
    iconName: "Code",
    supportedTypes: ".html",
    steps: [
      "Paste your target raw HTML/CSS structural string directly into our editor.",
      "Preview parsed contents in the local canvas viewer.",
      "Compile into standard PDF vector pages and download."
    ],
    faqs: [
      {
        question: "Can I paste external inline CSS styles?",
        answer: "Yes. Standard inline configurations and typography directives render flawlessly."
      },
      {
        question: "Can I translate structural elements like forms?",
        answer: "Text inputs, headers, tables, and borders are mapped neatly to vector boundaries."
      },
      {
        question: "Is there a limit on code block sizes?",
        answer: "No, standard custom scripts or static email templates fit well within compiler capacity."
      }
    ]
  },
  {
    id: "pdf-to-jpg",
    name: "PDF to JPG",
    group: "convert-from",
    description: "Render pages of your PDF document into crisp, downloadable high-fidelity JPEG digital illustrations.",
    shortDescription: "Convert PDF document pages to standalone JPGs.",
    iconName: "FileImage",
    supportedTypes: ".pdf",
    steps: [
      "Select and open the source PDF record.",
      "Our PDF.js engine scans pages, drawing them onto vector canvas formats.",
      "Extract each sheet into individual digital JPG elements to download."
    ],
    faqs: [
      {
        question: "Which resolution scale does the system adopt?",
        answer: "PDFQuick uses standard pixel densities suitable for clear web reviews and digital distribution."
      },
      {
        question: "Are pages merged or kept separate?",
        answer: "Each unique sheet is converted to its own separate standalone image file."
      },
      {
        question: "Are password protected records accessible?",
        answer: "You will first need to unlock password-protected records prior to rendering."
      }
    ]
  },
  {
    id: "pdf-to-png",
    name: "PDF to PNG",
    group: "convert-from",
    description: "Transform PDF page documents to high-quality transparent PNG file streams natively.",
    shortDescription: "Convert target system sheets to sharp PNGs.",
    iconName: "Image",
    supportedTypes: ".pdf",
    steps: [
      "Upload your PDF directly to the local parser.",
      "Process the document to isolate and render individual slides.",
      "Download a neat suite of transparent digital PNG pages."
    ],
    faqs: [
      {
        question: "What is the difference between JPG and PNG output?",
        answer: "PNG supports transparency layers, presenting superior line art vector representations."
      },
      {
        question: "Do converted images contain visual watermarks?",
        answer: "No. PDFQuick is free and open, offering raw un-marked outputs."
      }
    ]
  },
  {
    id: "pdf-to-text",
    name: "PDF to Text",
    group: "convert-from",
    description: "Scan through all page layers, extract unicode letters, and download a simple pure TXT file.",
    shortDescription: "Extract all text elements to text files.",
    iconName: "FileCode",
    supportedTypes: ".pdf",
    steps: [
      "Open your target searchable PDF inside the reader.",
      "Our background parser sweeps text elements across nodes.",
      "Download a pure UTF-8 .txt transcript in a click."
    ],
    faqs: [
      {
        question: "Does it extract words from scan photos?",
        answer: "It handles standard vector text. Flat optical scan photos require OCR layers which aren't standard client-side features, but any indexable text document parses instantly."
      },
      {
        question: "Does it keep original spacing and paragraph layouts?",
        answer: "The text extractor sweeps page flows top-to-bottom and side-to-side, retaining column boundaries gracefully."
      }
    ]
  },
  {
    id: "compress-pdf",
    name: "Compress PDF",
    group: "optimize",
    description: "Optimize metadata parameters and restructure code streams to generate smaller downloadable PDFs.",
    shortDescription: "Shrink PDF file footprint in a flash.",
    iconName: "Minimize2",
    supportedTypes: ".pdf",
    steps: [
      "Upload your PDF and observe current size variables.",
      "Choose to execute metadata consolidation controls.",
      "Download an optimized, highly optimized compact PDF."
    ],
    faqs: [
      {
        question: "Does compression lower visual text readability?",
        answer: "Vectors, text layers, and layout indices remain sharp and legible."
      },
      {
        question: "How much size can we save?",
        answer: "Typically files with unused redundant resources shrink by 15% to 45% safely."
      }
    ]
  },
  {
    id: "repair-pdf",
    name: "Repair PDF",
    group: "optimize",
    description: "Attempt structural restoration of partially broken or corrupted PDF structures.",
    shortDescription: "Restore valid layout files and rebuild PDFs.",
    iconName: "Wrench",
    supportedTypes: ".pdf",
    steps: [
      "Select the damaged or corrupted PDF record.",
      "PDFQuick sweeps syntax tables, repairing damaged reference arrays.",
      "Repackage pages inside a standardized compliance wrapper to download."
    ],
    faqs: [
      {
        question: "Can it resolve all corrupted files?",
        answer: "It resolves cross-reference offset errors and header bugs. Highly scrambled zero-byte files may be beyond recovery, but PDFQuick applies strong healing standards."
      }
    ]
  },
  {
    id: "protect-pdf",
    name: "Protect PDF",
    group: "security",
    description: "Add a solid security layer by applying powerful custom password protection to your private PDFs.",
    shortDescription: "Secure PDFs with a robust access password.",
    iconName: "Lock",
    supportedTypes: ".pdf",
    steps: [
      "Upload your public standard input PDF.",
      "Input a private password key into the protection console.",
      "Apply locking parameters and download the protected document."
    ],
    faqs: [
      {
        question: "Which encryption standards are used?",
        answer: "Standard 128-bit PDF encryption is applied to lock text blocks and metadata structures."
      },
      {
        question: "Can PDFQuick staff recover lost passwords?",
        answer: "No. All encryption happens locally in your browser, so we never store your data or passwords."
      }
    ]
  },
  {
    id: "unlock-pdf",
    name: "Unlock PDF",
    group: "security",
    description: "Remove protective password shields from PDFs recursively, granting fast access to edit sheets.",
    shortDescription: "Remove password access restrictions from PDFs.",
    iconName: "Unlock",
    supportedTypes: ".pdf",
    steps: [
      "Open your locked, password-restricted PDF.",
      "Supply the valid author password key to decrypt elements.",
      "Decrypt structures and obtain an un-restricted PDF."
    ],
    faqs: [
      {
        question: "Can I unlock files without knowing the original password?",
        answer: "No. You must know the password to establish high-fidelity local decoding coordinates."
      }
    ]
  },
  {
    id: "add-watermark",
    name: "Add Watermark",
    group: "edit",
    description: "Inscribe uniform transparent or solid stamp messages directly onto PDF structures.",
    shortDescription: "Apply custom text messages across PDF pages.",
    iconName: "Sparkles",
    supportedTypes: ".pdf",
    steps: [
      "Load your target PDF file.",
      "Enter custom watermark texts, opacity percentages, and color hexes.",
      "Engrave elements across documents and download."
    ],
    faqs: [
      {
        question: "Can the watermark text be removed easily?",
        answer: "The watermark is compiled directly in the underlying canvas vector context, so it is highly permanent."
      }
    ]
  },
  {
    id: "add-page-numbers",
    name: "Add Page Numbers",
    group: "edit",
    description: "Position sequential custom header or footer annotations easily.",
    shortDescription: "Add automated page numbers in footers/headers.",
    iconName: "Hash",
    supportedTypes: ".pdf",
    steps: [
      "Choose a standard indexed PDF file.",
      "Select dynamic numeric alignments (header/footer, left/center/right).",
      "Process indices instantly, outputting numbered pages."
    ],
    faqs: [
      {
        question: "Can we exclude the cover page?",
        answer: "Yes, you can specify page indexes (e.g. skip page 1) to ignore specific cover fields."
      }
    ]
  },
  {
    id: "pdf-editor",
    name: "PDF Editor",
    group: "edit",
    description: "Simulate solid element annotations, overlay text, or outline zones cleanly on document previews.",
    shortDescription: "Add annotations, shapes, and texts at coordinates.",
    iconName: "PenTool",
    supportedTypes: ".pdf",
    steps: [
      "Open your document slides in our editing layout.",
      "Select a page, position text strings, or draw visual markup lines.",
      "Synthesize overlay fields in a combined final PDF download."
    ],
    faqs: [
      {
        question: "Does it support vector signature draws?",
        answer: "Yes, you can type annotations and position them cleanly on standard scales."
      }
    ]
  }
];
