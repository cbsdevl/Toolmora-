export interface ToolMediaGuide {
  illustration: string;
  steps: { title: string; desc: string }[];
  benefits: { title: string; desc: string }[];
  specs: { label: string; value: string }[];
  useCases: { scenario: string; benefit: string }[];
  deepGuide: { heading: string; paragraphs: string[] }[];
}

export const TOOL_MEDIA_GUIDES: Record<string, ToolMediaGuide> = {
  "pdf-merger": {
    illustration: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=1000&q=80",
    steps: [
      { title: "1. Select or Drop PDF Files", desc: "Drag multiple PDF documents directly onto the upload dropzone. Our local engine parses file headers instantly." },
      { title: "2. Arrange Sequential Order", desc: "Use the interactive canvas cards or up/down controls to visually sort your documents in exact reading sequence." },
      { title: "3. Merge & Download", desc: "Click 'Merge PDFs'. The in-memory byte compiler assembles your combined document in milliseconds with zero quality loss." }
    ],
    benefits: [
      { title: "100% In-Memory Processing", desc: "No files are uploaded to remote servers. All byte stream splicing executes strictly inside your browser sandbox." },
      { title: "Preserves Vector Crispness", desc: "Text remain 100% selectable and vector fonts remain infinitely scalable without lossy rasterization." },
      { title: "Zero Size Restrictions", desc: "Because execution relies on your local system memory rather than server bandwidth limits, you can merge large books and reports." },
      { title: "Universal PDF Compatibility", desc: "Outputs strictly adhere to ISO 32000-1 standards, ensuring compatibility across Adobe Acrobat, iOS, Android, and web browsers." }
    ],
    specs: [
      { label: "Execution Environment", value: "Client-side WebAssembly & TypedArrays" },
      { label: "Data Retention", value: "0 ms (Purged on tab close)" },
      { label: "Maximum File Limit", value: "Limited only by device RAM" },
      { label: "Standard Compliance", value: "ISO 32000-1 PDF Standard" }
    ],
    useCases: [
      { scenario: "Academic Research & Thesis", benefit: "Consolidate separate dissertation chapters, appendices, and reference bibliographies into a single submission document." },
      { scenario: "Legal Case Files & Contracts", benefit: "Combine engagement letters, confidentiality agreements, and signed exhibit addendums securely without cloud leaks." },
      { scenario: "Finance & Tax Filings", benefit: "Merge quarterly invoices, receipt scans, and bank account reconciliations for clean accounting records." }
    ],
    deepGuide: [
      {
        heading: "Understanding the Mechanics of PDF Byte Splicing",
        paragraphs: [
          "A Portable Document Format file is fundamentally structured as a tree of binary objects referenced by a Cross-Reference Table (XREF). Each page is represented as a dictionary object containing media boundaries (MediaBox, CropBox), font resources, and stream references.",
          "When you merge documents using ToolMora's client-side merger, our engine iterates through the catalog dictionaries of each input file, remaps object reference IDs to eliminate collisions, and writes a unified XREF table directly into an in-memory Uint8Array. This preserves embedded font subsets and vector line art without recalculating pixel rasters."
        ]
      },
      {
        heading: "Why Cloud-Based Mergers Pose Serious Privacy Hazards",
        paragraphs: [
          "When using typical online conversion portals, your entire PDF file must be transmitted over the internet to a third-party server. These servers frequently write incoming payloads to temporary disk arrays, exposing financial figures, medical records, and corporate disclosures to potential breaches and automated content indexing.",
          "ToolMora solves this fundamentally: by keeping execution entirely within the client's web browser, no network packets carrying file content are ever generated. You can even disconnect your internet connection entirely after loading the page and continue merging files offline with total confidence."
        ]
      }
    ]
  },

  "image-compressor": {
    illustration: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1000&q=80",
    steps: [
      { title: "1. Upload Your Image", desc: "Select JPEG, PNG, or WebP files from your computer or phone, or paste directly from your clipboard." },
      { title: "2. Adjust Compression Factor", desc: "Slide the quality selector between 10% and 100% to find the perfect balance between byte size and optical clarity." },
      { title: "3. Compare & Save", desc: "Inspect real-time savings (e.g. 78% reduction) with live side-by-side preview and click 'Download Compressed Image'." }
    ],
    benefits: [
      { title: "Up to 85% Size Reduction", desc: "Advanced quantization algorithms strip imperceptible high-frequency visual noise while keeping lines sharp." },
      { title: "Instant Live Preview", desc: "View the exact visual output and compressed file weight in real-time before downloading." },
      { title: "Core Web Vitals Booster", desc: "Optimizing your image assets accelerates Largest Contentful Paint (LCP) and improves Google Search rankings." },
      { title: "Zero Server Upload", desc: "Compression executes locally via HTML5 Canvas 2D rendering contexts without consuming mobile data." }
    ],
    specs: [
      { label: "Rendering Engine", value: "HTML5 Canvas 2D / WebGL" },
      { label: "Color Subsampling", value: "YCbCr 4:2:0 / 4:2:2 Quantization" },
      { label: "Supported Formats", value: "JPEG, PNG, WebP, AVIF" },
      { label: "Privacy Rating", value: "100% Client-Side Sandbox" }
    ],
    useCases: [
      { scenario: "E-Commerce Product Catalogs", benefit: "Shrink multi-megapixel photography down to under 150KB for rapid mobile loading and reduced bandwidth bills." },
      { scenario: "Job & University Portals", benefit: "Reduce scanned passport photos and ID cards to meet strict 200KB application portal upload ceilings." },
      { scenario: "Social Media & Blog Publishing", benefit: "Optimize featured hero images for rapid social feed previews and instant mobile browser rendering." }
    ],
    deepGuide: [
      {
        heading: "The Science of Lossy vs. Lossless Image Compression",
        paragraphs: [
          "Digital images store pixel matrices consisting of red, green, and blue color channels. High-resolution photos from modern smartphones routinely reach 12 to 48 megapixels, resulting in raw file sizes exceeding 10 megabytes. When transmitted across mobile networks, these assets cause frustrating page delays.",
          "ToolMora's compression engine exploits the human visual system's natural limitations. The human eye possesses far more rod cells (responsible for detecting brightness/luminance) than cone cells (responsible for color hue). By converting pixel grids into YCbCr space, the encoder safely reduces color resolution while maintaining crisp brightness edges, achieving massive file shrinkage with zero noticeable degradation."
        ]
      }
    ]
  },

  "password-generator": {
    illustration: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1000&q=80",
    steps: [
      { title: "1. Configure Length & Rules", desc: "Select length (from 8 to 64 characters) and toggle uppercase, lowercase, numbers, and special symbols." },
      { title: "2. Generate High-Entropy String", desc: "Our engine executes window.crypto CSPRNG to pull true hardware entropy for cryptographic unpredictability." },
      { title: "3. Audit Strength & Copy", desc: "Inspect the entropy bit rating (e.g. 128-bit Military Grade) and click 'Copy Password' to safely paste into your manager." }
    ],
    benefits: [
      { title: "CSPRNG Cryptographic Entropy", desc: "Uses the host OS cryptographic entropy pool rather than insecure pseudo-random Math.random() algorithms." },
      { title: "Zero Telemetry Logging", desc: "Your generated secrets are never sent across network interfaces or stored in analytics trackers." },
      { title: "Brute-Force Resistance", desc: "Passes NIST SP 800-63B standards to withstand modern multi-GPU dictionary attacks." },
      { title: "Custom Character Sets", desc: "Exclude ambiguous characters (like 1, l, 0, O) to prevent typing errors on mobile keyboards." }
    ],
    specs: [
      { label: "Entropy Source", value: "window.crypto.getRandomValues()" },
      { label: "Standard Pool Size", value: "94 Printable ASCII Characters" },
      { label: "Cracking Resistance", value: "Exceeds 100+ bits of entropy" },
      { label: "NIST Compliance", value: "SP 800-63B Guidelines" }
    ],
    useCases: [
      { scenario: "Database & Cloud API Secrets", benefit: "Generate 32-character high-entropy secret tokens for AWS IAM keys, Stripe webhooks, and SSH keys." },
      { scenario: "Enterprise Master Credentials", benefit: "Establish bulletproof master passphrases for 1Password, Bitwarden, or KeePass password vaults." },
      { scenario: "Wi-Fi & Network Security", benefit: "Deploy complex WPA3 alphanumeric keys that defeat nearby wireless packet cracking attempts." }
    ],
    deepGuide: [
      {
        heading: "Why Pseudo-Random Number Generators (PRNG) Fail in Security",
        paragraphs: [
          "Many basic online tools rely on JavaScript's Math.random() function. This is dangerous because Math.random() is deterministic—given a small sequence of previous outputs, an attacker using automated tools can deduce the internal seed and predict future credentials with 100% accuracy.",
          "ToolMora uses window.crypto.getRandomValues(), which connects directly to the operating system's cryptographic random pool (e.g., /dev/urandom on Linux/macOS or CryptGenRandom on Windows). This guarantees that every character is chosen with true physical unpredictability."
        ]
      }
    ]
  },

  "qr-code-generator": {
    illustration: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1000&q=80",
    steps: [
      { title: "1. Choose Your Content Type", desc: "Enter a website URL, contact vCard, Wi-Fi configuration credentials, or plain text note." },
      { title: "2. Customize Palette & Resolution", desc: "Pick custom foreground and background colors and select your desired error correction tier." },
      { title: "3. Download High-Res Asset", desc: "Export your generated QR code in crisp PNG or SVG vector format ready for digital displays or print production." }
    ],
    benefits: [
      { title: "Reed-Solomon Error Correction", desc: "Codes remain fully scannable even if up to 30% of the graphic is damaged, scratched, or obscured by a logo." },
      { title: "Static & Permanent Codes", desc: "Unlike promotional redirect links that expire when paywalls hit, our codes encode raw data directly and never expire." },
      { title: "High-Resolution Output", desc: "Export at high DPI suitable for billboards, physical product packaging, and restaurant menus." },
      { title: "Universal Scanner Compatibility", desc: "Instantly recognized by standard iOS Camera, Google Lens, and all Android scanning utilities." }
    ],
    specs: [
      { label: "Standard Encoding", value: "ISO/IEC 18004 QR Specification" },
      { label: "Error Correction Levels", value: "L (7%), M (15%), Q (25%), H (30%)" },
      { label: "Output Formats", value: "High-DPI PNG, SVG Vector" },
      { label: "Code Expiration", value: "Never (100% Static Direct Encoding)" }
    ],
    useCases: [
      { scenario: "Restaurant Menus & Tables", benefit: "Provide contactless diners with immediate digital access to menus without printing recurring paper updates." },
      { scenario: "Wi-Fi Guest Access", benefit: "Encode your Wi-Fi SSID and security key so visiting friends or conference attendees connect in one scan." },
      { scenario: "Business Cards & Networking", benefit: "Embed complete vCard contact details that import directly into client address books upon scanning." }
    ],
    deepGuide: [
      {
        heading: "How QR Code Error Correction Works",
        paragraphs: [
          "Quick Response (QR) codes utilize the Reed-Solomon algebraic error correction algorithm. This mathematical principle introduces redundant parity blocks into the two-dimensional matrix. Even if portions of the symbol are torn, shaded by harsh sunlight, or covered by a custom brand icon, scanning devices reconstruct the missing bytes seamlessly.",
          "Choosing Level H (High) provides 30% recovery capability, making it the industry standard for outdoor signage, vehicle decals, and merchandise that may suffer environmental wear over time."
        ]
      }
    ]
  },

  "json-formatter": {
    illustration: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80",
    steps: [
      { title: "1. Paste Raw or Minified JSON", desc: "Drop API response payloads, configuration files, or logs into the source text editor." },
      { title: "2. Format, Validate or Minify", desc: "Click 'Format' to indent with 2 or 4 spaces, or 'Minify' to strip whitespace for production payloads." },
      { title: "3. Copy Clean Output", desc: "Copy the perfectly formatted syntax tree with one click, or inspect syntax errors flagged with line numbers." }
    ],
    benefits: [
      { title: "Strict Syntactic Validation", desc: "Identifies missing brackets, stray commas, and invalid quotation marks with line-precise debugging cues." },
      { title: "Collapsible Nested Hierarchy", desc: "Browse complex multi-megabyte payloads with intuitive expanding and collapsing node trees." },
      { title: "Safe Developer Privacy", desc: "Inspect sensitive user tokens and database snapshots without sending data to third-party formatters." },
      { title: "Minification Capabilities", desc: "Strip whitespace and comments to reduce network transfer payloads before deploying to production." }
    ],
    specs: [
      { label: "Parsing Specification", value: "ECMA-404 JSON Data Interchange" },
      { label: "Indentation Options", value: "2 Spaces, 4 Spaces, Tabs, Compact" },
      { label: "Validation Speed", value: "Native V8 In-Memory JSON Parser" },
      { label: "Data Leak Risk", value: "Zero (Operates within browser sandbox)" }
    ],
    useCases: [
      { scenario: "REST & GraphQL API Debugging", benefit: "Format dense single-line server responses to quickly identify response statuses and nested object properties." },
      { scenario: "Configuration File Management", benefit: "Sanitize and structure package.json, tsconfig.json, and Kubernetes manifests before committing to git." },
      { scenario: "Data Migration & ETL Validation", benefit: "Verify that exported database payloads match strict syntactic standards before importing into data warehouses." }
    ],
    deepGuide: [
      {
        heading: "The Syntactic Rules of ECMA-404 JSON",
        paragraphs: [
          "JSON requires strict compliance with structural standards: keys must be enclosed in double quotation marks, trailing commas after the final key are strictly forbidden, and primitive numbers must not include leading zeros. Failure to follow these rules causes parser crashes in production microservices.",
          "ToolMora's formatter combines fast native parsing with helpful error highlighting, pinpointing the exact character offset where a syntax break occurred to make debugging seamless."
        ]
      }
    ]
  },

  "bmi-calculator": {
    illustration: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80",
    steps: [
      { title: "1. Enter Height and Weight", desc: "Switch easily between Metric (cm, kg) or Imperial (feet, inches, lbs) measuring systems." },
      { title: "2. View Instant BMI Score", desc: "Our engine executes the Quetelet formula and plots your score on the official WHO clinical classification scale." },
      { title: "3. Review Healthy Weight Range", desc: "Discover your optimal target weight range and explore actionable dietary and fitness guidelines." }
    ],
    benefits: [
      { title: "Official WHO Classification", desc: "Calculated according to official World Health Organization clinical standards for adults." },
      { title: "Dual Measurement Units", desc: "Seamless conversion between Metric and Imperial units with zero manual math required." },
      { title: "Ideal Weight Range Projection", desc: "Displays exact weight boundaries to guide sustainable wellness, nutrition, and exercise routines." },
      { title: "100% Private Health Data", desc: "No health telemetry, weight figures, or biometric records are logged or tracked." }
    ],
    specs: [
      { label: "Standard Formula", value: "Weight (kg) / [Height (m)]²" },
      { label: "Guideline Authority", value: "World Health Organization (WHO)" },
      { label: "Supported Ranges", value: "Underweight, Normal, Overweight, Obese" },
      { label: "Telemetry Tracking", value: "Zero (Data stays on your device)" }
    ],
    useCases: [
      { scenario: "Personal Wellness Tracking", benefit: "Establish a baseline metric before starting a new fitness or strength training regimen." },
      { scenario: "Clinical Health Screenings", benefit: "Provide quick preliminary assessments of body mass proportionality during routine wellness checkups." },
      { scenario: "Athletic Weight Class Planning", benefit: "Help combat sports athletes and endurance runners calibrate target competition categories responsibly." }
    ],
    deepGuide: [
      {
        heading: "Interpreting Body Mass Index in Context",
        paragraphs: [
          "The Body Mass Index (BMI) was created by Belgian mathematician Adolphe Quetelet as a statistical population tool. For the average adult, BMI offers an effective, non-invasive method to screen for weight categories that may correlate with cardiovascular disease, hypertension, or type 2 diabetes.",
          "However, BMI does not differentiate between lean muscle, bone density, and visceral fat. Athletes with high muscle mass may register higher BMI numbers despite having excellent metabolic health. Always consider BMI as one useful data point alongside waist circumference, blood pressure, and cardiovascular endurance."
        ]
      }
    ]
  }
};

export function getToolGuide(toolId: string, toolName: string, category: string): ToolMediaGuide {
  if (TOOL_MEDIA_GUIDES[toolId]) {
    return TOOL_MEDIA_GUIDES[toolId];
  }

  // Fallback high-value editorial generator ensuring EVERY tool has comprehensive content
  const categoryIllustrations: Record<string, string> = {
    "pdf-tools": "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=1000&q=80",
    "developer-tools": "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80",
    "image-tools": "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1000&q=80",
    "text-tools": "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=80",
    "student-tools": "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1000&q=80",
    "finance-tools": "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1000&q=80",
    "seo-tools": "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1000&q=80"
  };

  const illustration = categoryIllustrations[category] || "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80";

  return {
    illustration,
    steps: [
      { title: `1. Input Your Data or File`, desc: `Load your text, inputs, or source files into the interactive workspace. All processing starts instantly.` },
      { title: `2. Configure Processing Options`, desc: `Fine-tune your parameters, review live previews, and calibrate the tool to match your exact requirements.` },
      { title: `3. Instant Local Output`, desc: `Copy formatted results, download synthesized files, or inspect metrics directly in your browser with zero latency.` }
    ],
    benefits: [
      { title: "100% Client-Side Sovereign Execution", desc: "No remote server uploads. Your data and files never leave your machine, guaranteeing absolute data privacy." },
      { title: "Zero Latency & Network Delays", desc: "Operates at native CPU and GPU speeds, delivering near-instantaneous output even on low-bandwidth connections." },
      { title: "High-Fidelity Output", desc: "Adheres to rigorous industry mathematical, typographic, and cryptographic standards for pristine results." },
      { title: "Always Free & Unrestricted", desc: "No hidden subscription paywalls, no forced account signups, and no artificial daily usage quotas." }
    ],
    specs: [
      { label: "Execution Sandbox", value: "Local Browser V8 / WebAssembly" },
      { label: "Data Retention", value: "Zero (Ephemeral In-Memory)" },
      { label: "Network Activity", value: "Zero Payload Packets Transmitted" },
      { label: "Compatibility", value: "Chrome, Safari, Firefox, Edge, Mobile" }
    ],
    useCases: [
      { scenario: "Professional Workflow Automation", benefit: `Streamline daily digital tasks without paying for bulky enterprise software suites.` },
      { scenario: "Academic & Research Work", benefit: `Calculate formulas, format references, and prepare documents with verified precision.` },
      { scenario: "Confidential Data Handling", benefit: `Manipulate proprietary internal corporate records with guaranteed zero-leak safety.` }
    ],
    deepGuide: [
      {
        heading: `Comprehensive Overview of ${toolName}`,
        paragraphs: [
          `${toolName} is engineered specifically for digital professionals, developers, students, and creators who need fast, reliable results without compromising security. By running all processing algorithms natively inside your browser's computational environment, ToolMora delivers superior speed while eliminating server-side data retention hazards.`,
          `Unlike traditional web services that require uploading your valuable data to remote servers, our solution executes in local memory. This ensures your workflow remains productive, private, and dependable regardless of network speed or internet availability.`
        ]
      }
    ]
  };
}
