export interface ProjectGalleryItem {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectLayer {
  id: string;
  name: string;
  summary: string;
  stack: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  demoUrl?: string;
  // Detailed project page fields - fill in or expand as needed
  category?: string;
  coverImage?: string;
  role?: string;
  year?: string;
  status?: string;
  overview?: string;
  highlights?: string[];
  layers?: ProjectLayer[];
  architecture?: string;
  challenges?: string;
  gallery?: ProjectGalleryItem[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  description: string;
  technologies?: string[];
}

export interface EducationItem {
  id: string;
  period: string;
  institution: string;
  program: string;
  description?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
  description: string;
  technologies?: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
  description: string;
  skills?: string[];
  credentialUrl?: string;
}

export interface AboutHighlight {
  id: string;
  category: string;
  title: string;
  description: string;
  icon: "education" | "focus" | "location";
}

export interface PortfolioData {
  owner: {
    name: string;
    brand: string;
    title: string;
    bio: string;
    location: string;
    email: string;
    github: string;
    linkedin?: string;
  };
  navigation: Array<{
    id: string;
    label: string;
    href: string;
  }>;
  aboutHighlights: AboutHighlight[];
  projects: ProjectItem[];
  skillGroups: SkillGroup[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  achievements: AchievementItem[];
  certifications: CertificationItem[];
}

export const portfolioData: PortfolioData = {
  owner: {
    name: "Amirul Nur Cahyo",
    brand: "MirrDev",
    title: "Building Software, Exploring Systems",
    bio: "Curious about how systems are built and how they break. I build web applications, explore AI and machine learning, learn cybersecurity, and make games in Godot.",
    location: "Palembang, South Sumatra, Indonesia",
    email: "nurcahyoamirul@gmail.com",
    github: "https://github.com/Hatzlingr",
    linkedin: "https://linkedin.com/in/amirul-nur-cahyo-a88485322",
  },
  navigation: [
    { id: "home", label: "Home", href: "/" },
    { id: "about", label: "About", href: "/about" },
    { id: "projects", label: "Projects", href: "/projects" },
    { id: "skills", label: "Skills", href: "/skills" },
    { id: "experiences", label: "Experiences", href: "/experiences" },
    { id: "contact", label: "Contact", href: "/contact" },
  ],
  aboutHighlights: [
    {
      id: "focus",
      category: "Interests",
      title: "What I Do",
      description: "Web Development, AI / Machine Learning, Cybersecurity & Game Dev",
      icon: "focus",
    },
    {
      id: "education",
      category: "Education",
      title: "University",
      description: "Universitas Sriwijaya • Informatics Engineering",
      icon: "education",
    },
    {
      id: "location",
      category: "Base",
      title: "Location",
      description: "South Sumatra, Indonesia (UTC+7)",
      icon: "location",
    },
  ],
  projects: [
    {
      id: "splitnota",
      title: "SplitNota",
      category: "Web Application · AI",
      description:
        "Web app that scans receipts using the Gemini API and splits bills fairly, including tax and service charges.",
      overview:
        "SplitNota is a Next.js and TypeScript web app that scans receipts with the Gemini API and splits bills fairly, including tax and service charges.",
      highlights: [
        "Scans receipts using the Gemini API",
        "Splits bills fairly and calculates tax and service charges automatically",
        "Built with Next.js, TypeScript, and Tailwind CSS, deployed on Vercel",
      ],
      layers: [
        {
          id: "ui",
          name: "Presentation UI",
          summary:
            "Receipt upload and bill summary UI built with Next.js and Tailwind CSS.",
          stack: ["Next.js", "Tailwind CSS"],
        },
        {
          id: "logic",
          name: "Split Calculation",
          summary:
            "TypeScript logic that splits line items, tax, and service charges across people.",
          stack: ["TypeScript"],
        },
        {
          id: "ai",
          name: "Receipt Scanning",
          summary:
            "Parses receipt images and extracts line items via the Gemini API.",
          stack: ["Gemini API"],
        },
        {
          id: "deploy",
          name: "Hosting & Delivery",
          summary: "Hosted and deployed on Vercel.",
          stack: ["Vercel"],
        },
      ],
      tags: ["Next.js", "TypeScript", "Gemini API", "Tailwind CSS", "Vercel"],
      githubUrl: "https://github.com/Hatzlingr/splitnota",
      demoUrl: "https://splitnota.vercel.app",
      // Optional detail template fields you can populate anytime:
      // role: "Full-Stack Developer",
      // year: "2025",
      // status: "Completed",
      // architecture: "Describe system architecture and API flow here.",
      // challenges: "Describe key engineering challenges and solutions here.",
      // gallery: [{ src: "/images/projects/splitnota-1.png", alt: "SplitNota interface" }],
    },
    {
      id: "movie-review-laravel",
      title: "ELITISRIPIW",
      category: "Full-Stack Web Application",
      description:
        "Full-stack movie review and rating site built with Laravel, with user accounts, watchlists, and reviews.",
      overview:
        "ELITISRIPIW is a movie review and rating web app built with Laravel and MySQL. Users can sign in, keep personal watchlists, rate movies, and write reviews.",
      highlights: [
        "User authentication and personal accounts",
        "Personal watchlists to save and track movies",
        "Movie ratings and review management",
      ],
      layers: [
        {
          id: "frontend",
          name: "Frontend Views",
          summary:
            "Rating, review, and watchlist pages built with Tailwind CSS and JavaScript.",
          stack: ["Tailwind CSS", "JavaScript"],
        },
        {
          id: "backend",
          name: "Application & Auth",
          summary:
            "Laravel routing, authentication, and review CRUD logic.",
          stack: ["Laravel", "PHP"],
        },
        {
          id: "data",
          name: "Relational Storage",
          summary:
            "MySQL database storing user accounts, watchlists, ratings, and reviews.",
          stack: ["MySQL"],
        },
      ],
      tags: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "JavaScript"],
      githubUrl: "https://github.com/sheisndz/ELITISRIPIW",
    },
    {
      id: "toxemia-game",
      title: "TOXEMIA",
      category: "3D Game Development",
      description:
        "Top-down 3D action-puzzle dungeon crawler built in 10 days for a game jam using Godot and Blender.",
      overview:
        "TOXEMIA is a top-down 3D action-puzzle dungeon crawler built in 10 days for a game jam using Godot Engine, GDScript, and Blender.",
      highlights: [
        "Top-down 3D action-puzzle dungeon crawler gameplay",
        "Built and submitted in a 10-day game jam",
        "3D assets and game logic built with Blender, Godot, and GDScript",
      ],
      layers: [
        {
          id: "assets",
          name: "3D Assets & Scene",
          summary:
            "3D dungeon models and props made in Blender.",
          stack: ["Blender", "3D Game Dev"],
        },
        {
          id: "gameplay",
          name: "Gameplay & Puzzles",
          summary:
            "Top-down movement, action mechanics, and dungeon puzzle logic in GDScript.",
          stack: ["GDScript"],
        },
        {
          id: "engine",
          name: "Runtime Engine",
          summary:
            "3D rendering, physics, and final game jam build in Godot.",
          stack: ["Godot"],
        },
      ],
      tags: ["Godot", "GDScript", "Blender", "3D Game Dev"],
      githubUrl: "https://github.com/Hatzlingr",
    },
    {
      id: "hiragana-dtw-recognizer",
      title: "Hiragana DTW Recognizer",
      category: "Pattern Recognition · Web",
      description:
        "Real-time recognition for all 46 Gojuon Hiragana characters from drawn strokes using 2D Dynamic Time Warping, with no deep learning.",
      overview:
        "Classifies all 46 standard Gojuon Hiragana characters (あ to ん) in real time from drawn strokes without deep learning or OCR libraries. Combines bounding-box normalization, arc-length resampling, Sakoe-Chiba constrained 2D DTW, manual k-NN Top-3 ranking, and stroke-order (kakijun) checks in a Flask and HTML5 Canvas web app.",
      highlights: [
        "Recognizes all 46 Gojuon Hiragana characters (あ to ん) parsed from KanjiVG Bezier strokes",
        "Runs in ~1 to 2 ms on CPU using C-accelerated dtaidistance 2D DTW and O(1) stroke-count pre-filtering",
        "Checks stroke order (kakijun) to flag reversed strokes and wrong order",
        "Flask and HTML5 Canvas web demo supporting mouse, touchpad, and stylus input",
      ],
      layers: [
        {
          id: "canvas",
          name: "Stroke Canvas UI",
          summary:
            "HTML5 Canvas using pointer events to capture strokes from mouse, touchpad, or stylus.",
          stack: ["HTML5 Canvas", "JavaScript"],
        },
        {
          id: "preprocessing",
          name: "Geometry & Resampling",
          summary:
            "Bounding-box normalization that keeps aspect ratio intact, plus per-stroke arc-length resampling.",
          stack: ["Python", "NumPy"],
        },
        {
          id: "dtw-engine",
          name: "2D DTW & Kakijun Engine",
          summary:
            "Sakoe-Chiba 2D Dynamic Time Warping, manual k-NN Top-3 ranking, and stroke-order checks.",
          stack: ["Python", "2D DTW"],
        },
        {
          id: "deployment",
          name: "Web API & Deployment",
          summary:
            "Flask inference API deployed on Vercel, with scripts to generate evaluation plots.",
          stack: ["Flask", "Vercel"],
        },
      ],
      tags: ["Python", "Flask", "NumPy", "2D DTW", "HTML5 Canvas", "Vercel"],
      githubUrl: "https://github.com/Hatzlingr/hiragana-dtw-recognizer",
      demoUrl: "https://hiragana-dtw-recognizer.vercel.app",
    },
    {
      id: "bot-echo-file",
      title: "WhatsApp File Echo Bot",
      category: "Automation · Backend",
      description:
        "Personal WhatsApp bot in TypeScript and Baileys that echoes incoming media files back with original filenames and rate limiting, running on an Azure VM.",
      overview:
        "A personal WhatsApp bot built with TypeScript, Node.js, and Baileys. It listens for incoming documents, images, videos, and audio, downloads them to temp storage, sends the same file back to the sender with its original filename and MIME type, then deletes the temp file. Runs on an Azure Ubuntu 24.04 VM under systemd.",
      highlights: [
        "Echoes documents (PDF, DOCX, TXT), images, videos, audio, and voice notes",
        "Keeps original filenames and MIME types, and cleans up temp files in try/finally blocks",
        "Per-user sliding-window rate limiting with emoji reaction status while processing",
        "Deployed on an Azure Ubuntu 24.04 VM running Node.js 24 as a systemd service",
      ],
      layers: [
        {
          id: "gateway",
          name: "WhatsApp Gateway",
          summary:
            "Baileys listener that handles incoming media and skips text-only or self messages.",
          stack: ["TypeScript", "Baileys"],
        },
        {
          id: "guard",
          name: "Rate Limiter & Status",
          summary:
            "Per-user sliding-window rate limiter and reaction status updates while handling files.",
          stack: ["TypeScript", "Node.js"],
        },
        {
          id: "pipeline",
          name: "Temporary Media Pipeline",
          summary:
            "Downloads media to temp storage, sends it back with original filename and MIME type, then cleans up.",
          stack: ["Node.js"],
        },
        {
          id: "infra",
          name: "Cloud Service Runtime",
          summary:
            "Runs on an Azure Ubuntu 24.04 VM as a systemd service (wa-bot.service).",
          stack: ["Microsoft Azure", "Linux"],
        },
      ],
      tags: ["TypeScript", "Node.js", "Baileys", "Microsoft Azure", "Linux"],
      githubUrl: "https://github.com/Hatzlingr/bot_echo_file",
    },
    {
      id: "gema-when-yah",
      title: "GEMA",
      category: "2D Puzzle-Stealth Game",
      description:
        "Top-down 2D puzzle-stealth game in Godot 4.6 where sacrificing your character leaves Echo replays to solve puzzles and get past A* patrolling guards.",
      overview:
        "GEMA is a top-down 2D puzzle-stealth game built in Godot 4.6 with GDScript. Inside a dark research facility, you sacrifice yourself to leave behind physical 'Echo' replays of your previous path. Those echoes hold pressure plates, distract patrolling guards, and open routes across 5 levels with two possible endings.",
      highlights: [
        "Echo replay system (1 to 3 active echoes) that replays your movement to hold pressure plates and lure guards",
        "Guard and drone AI with raycast vision cones, sound detection, and 2D A* grid pathfinding",
        "Facility mechanics including bulkhead gates, signal wires, laser traps, toxic zones, dart turrets, and log terminals",
        "5 levels with two endings (Escape or Reboot) and custom 2D shaders",
      ],
      layers: [
        {
          id: "echo",
          name: "Echo Replay System",
          summary:
            "Records movement cycles and spawns HOLD_FINAL echoes so you can cooperate with past runs.",
          stack: ["GDScript"],
        },
        {
          id: "ai",
          name: "Guard AI & A* Navigation",
          summary:
            "Raycast vision cones, proximity and sound detection, and 2D A* grid pathfinding around gates.",
          stack: ["GDScript", "A* Pathfinding"],
        },
        {
          id: "mechanics",
          name: "Facility Puzzles & Hazards",
          summary:
            "Bulkhead gates, pressure plates, signal wires, timed/switched laser traps, toxic zones, and terminals.",
          stack: ["Godot"],
        },
        {
          id: "shaders",
          name: "Atmospheric 2D Shaders",
          summary:
            "Custom GDShader lighting and Forward Plus 2D rendering across 5 levels.",
          stack: ["GDShader", "Godot"],
        },
      ],
      tags: ["Godot", "GDScript", "GDShader", "2D Game Dev", "A* Pathfinding"],
      githubUrl: "https://github.com/RAMA-LPM/gema-when-yah",
    },
    {
      id: "gada-dss",
      title: "Dynamic GADA DSS",
      category: "Decision Support · Web",
      description:
        "Multi-criteria decision support web app implementing Grey Absolute Decision Analysis (GADA) with Excel/CSV import, automatic preprocessing, Recharts visuals, and 6-stage matrix audits.",
      overview:
        "A domain-agnostic web Decision Support System built with Next.js 16, React 19, and TypeScript around the Grey Absolute Decision Analysis (GADA) method. Users can upload 1-sheet or 2-sheet Excel/CSV datasets or build matrices manually in the editor, run two-stage preprocessing, inspect respondent consistency and all 6 audit matrices, and export a 4-sheet Excel report.",
      highlights: [
        "Imports 1-sheet and 2-sheet Excel/CSV datasets with automatic Cost/Benefit tag detection and a downloadable .xlsx template",
        "Two-stage preprocessing handles unit normalization, missing-value imputation, zero-variance criteria removal, and log-space aggregation",
        "Interactive Recharts charts, respondent consistency monitor, and 6-stage audit matrix inspector with Markdown/TSV copy",
        "4-sheet Excel report export via SheetJS and 15 Vitest unit tests benchmarking ground-truth edge cases",
      ],
      layers: [
        {
          id: "ui",
          name: "Workspace & Data Editor",
          summary:
            "Welcome screen, CRUD matrix editor, and tabbed results/audit views built with Next.js, Tailwind CSS v4, and shadcn/ui.",
          stack: ["Next.js", "Tailwind CSS", "TypeScript"],
        },
        {
          id: "engine",
          name: "GADA Math Engine",
          summary:
            "Two-stage preprocessing, strict positive validation, log-space geometric aggregation, and 6-stage matrix computation.",
          stack: ["TypeScript", "Vitest"],
        },
        {
          id: "charts",
          name: "Visuals & Audit Inspector",
          summary:
            "Recharts criteria weight and ranking charts paired with respondent consistency and AGRPC audit matrix views.",
          stack: ["Recharts", "React"],
        },
        {
          id: "io",
          name: "Spreadsheet Import & Export",
          summary:
            "Excel/CSV parsing, starter template generation, 4-sheet workbook export, and Markdown/TSV copy via SheetJS.",
          stack: ["SheetJS", "TypeScript"],
        },
      ],
      tags: ["Next.js", "TypeScript", "Recharts", "Tailwind CSS", "SheetJS", "Vitest"],
      githubUrl: "https://github.com/Hatzlingr/gada-dss",
    },
    {
      id: "ml-chronic-disease-children",
      title: "Early Childhood Health Analytics",
      category: "Machine Learning · Data",
      description:
        "Machine learning pipeline and Streamlit dashboard clustering Indonesian provinces by childhood chronic disease prevalence (asthma, pneumonia, and anemia) with K-Means, Random Forest, and SVM.",
      overview:
        "A team Machine Learning project from Universitas Sriwijaya analyzing early childhood chronic disease trends across Indonesian provinces. Combines K-Means clustering, Random Forest and SVM risk classification with 5-fold cross-validation, and a 3-tab Streamlit dashboard combining rule-based checks with trained ML predictions.",
      highlights: [
        "Clusters Indonesian provinces across asthma, pneumonia, and anemia prevalence using K-Means (evaluated with Elbow, Silhouette, and Davies-Bouldin metrics)",
        "Compares Random Forest and SVM classifiers with Stratified 5-Fold CV, feature importance, and ROC/AUC evaluation",
        "3-tab Streamlit app (Dashboard, Cluster, DSS) combining Plotly trend charts, saved joblib models, and rule-based risk recommendations",
        "Team project with contributions across data preparation, exploratory analysis, and base dashboard UI",
      ],
      layers: [
        {
          id: "data",
          name: "Data Prep & EDA",
          summary:
            "Cleaned provincial trend dataset (54 rows x 5 columns), exploratory analysis, and StandardScaler preprocessing.",
          stack: ["Python", "Pandas", "NumPy"],
        },
        {
          id: "clustering",
          name: "K-Means Clustering",
          summary:
            "Unsupervised grouping of provincial risk profiles evaluated via Elbow Method, Silhouette Score, and Davies-Bouldin Index.",
          stack: ["Scikit-Learn", "Python"],
        },
        {
          id: "supervised",
          name: "Random Forest & SVM",
          summary:
            "Stratified 5-Fold CV classification, feature importance analysis, and serialized joblib model artifacts.",
          stack: ["Scikit-Learn", "Joblib"],
        },
        {
          id: "dashboard",
          name: "Streamlit & DSS App",
          summary:
            "3-tab interactive Streamlit prototype with Plotly/Matplotlib charts and rule-plus-ML risk assessment.",
          stack: ["Streamlit", "Plotly"],
        },
      ],
      tags: ["Python", "Scikit-Learn", "Streamlit", "Pandas", "Plotly", "K-Means"],
      githubUrl: "https://github.com/Hatzlingr/ml-tema2-chronic-disease-children",
    },
  ],
  skillGroups: [
    {
      category: "Web Development",
      skills: [
        "Next.js",
        "React",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "PHP",
        "Laravel",
        "Node.js",
        "MySQL",
        "Supabase",
      ],
    },
    {
      category: "AI & Machine Learning",
      skills: ["Python", "Scikit-Learn", "Data Mining"],
    },
    {
      category: "Cybersecurity & Networking",
      skills: [
        "CTF (Web & Cryptography)",
        "Kali Linux",
        "Linux CLI",
        "Wazuh SIEM",
        "Wireshark",
        "Networking",
      ],
    },
    {
      category: "Game Development",
      skills: ["Godot Engine", "GDScript", "Blender 3D"],
    },
    {
      category: "Tools",
      skills: [
        "Git & GitHub",
        "WSL",
        "Docker",
        "Antigravity",
        "Microsoft Azure",
        "Vercel",
      ],
    },
  ],
  experiences: [
    {
      period: "2025",
      role: "Staff of Arrait Division",
      organization: "BO INTEL Fasilkom UNSRI",
      description:
        "Worked on web development and design projects for the organization.",
      technologies: ["PHP", "JavaScript", "Web Development", "Git"],
    },
    {
      period: "2025 - Present",
      role: "Staff of Media & Information",
      organization: "BO FASCO Fasilkom UNSRI",
      description:
        "Handle visual design, social media captions, and promotional content.",
      technologies: [
        "Figma",
        "Canva",
        "Social Media Strategy",
        "Content Creation",
      ],
    },
  ],
  education: [
    {
      id: "unsri",
      period: "2024 - Present",
      institution: "Universitas Sriwijaya",
      program: "Informatics Engineering",
      description:
        "Studying software engineering, AI and machine learning, cybersecurity, and game development.",
    },
    {
      id: "smkn1-jogonalan",
      period: "2021 - 2024",
      institution: "SMK Negeri 1 Jogonalan",
      program: "Teknik Jaringan, Komputer dan Telekomunikasi (TJKT)",
      description:
        "Learned computer hardware, Linux administration, computer networking, and telecommunications.",
    },
  ],
  achievements: [
    {
      id: "ctf-sumsel-2026",
      title: "2nd Place, South Sumatra Provincial CTF",
      issuer: "0xUCL Team",
      period: "2026",
      description:
        "Placed 2nd at the South Sumatra provincial Capture The Flag competition, solving web exploitation, forensics, and Linux challenges.",
      technologies: ["Kali Linux", "Python", "Web Security"],
    },
    {
      id: "ctf-online-top10",
      title: "Top 10 Finishes, Online Team CTFs",
      issuer: "0xUCL Team",
      period: "2026",
      description:
        "Reached Top 10 multiple times in online team CTF competitions solving web exploitation, forensics, and Linux challenges.",
      technologies: ["Kali Linux", "Python", "Web Security"],
    },
  ],
  certifications: [
    // Template for adding your certifications (displayed on /skills#certifications):
    // {
    //   id: "cert-example",
    //   title: "Certification Name",
    //   issuer: "Issuing Organization / Platform",
    //   period: "2025",
    //   description: "Short summary of what this certification covers.",
    //   skills: ["Next.js", "TypeScript"],
    //   credentialUrl: "https://...",
    // },
  ],
};

export function getProjectById(id: string): ProjectItem | undefined {
  return portfolioData.projects.find((project) => project.id === id);
}
