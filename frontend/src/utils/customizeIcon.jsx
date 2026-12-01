import React from "react";
import {
  Braces,
  Cog,
  Container,
  Database,
  File,
  FileArchive,
  FileCode,
  FileCog,
  FileDatabase,
  FileImage,
  FileKey,
  FileLock,
  FileSpreadsheet,
  FileTerminal,
  FileText,
  FolderClosed,
  FolderOpen,
  GitBranch,
  Info,
  Package,
  Shield,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";

// Crisp React atom emblem for .jsx / .tsx
const ReactAtomIcon = ({ size = 16, className = "text-cyan-400" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={`shrink-0 ${className}`}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="2.2" fill="currentColor" />
    <ellipse
      cx="12"
      cy="12"
      rx="9.5"
      ry="4"
      stroke="currentColor"
      strokeWidth="1.7"
    />
    <ellipse
      cx="12"
      cy="12"
      rx="9.5"
      ry="4"
      transform="rotate(60 12 12)"
      stroke="currentColor"
      strokeWidth="1.7"
    />
    <ellipse
      cx="12"
      cy="12"
      rx="9.5"
      ry="4"
      transform="rotate(120 12 12)"
      stroke="currentColor"
      strokeWidth="1.7"
    />
  </svg>
);

// Short text badge glyph for languages & formats (JS, TS, GO, PY, SQL, YML, etc.)
const TextGlyph = ({ label, size = 16, className = "text-yellow-400" }) => {
  const len = label.length;
  const fontSize = len <= 2 ? "12" : len === 3 ? "9.2" : "7.5";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <text
        x="12"
        y="16.2"
        textAnchor="middle"
        fill="currentColor"
        fontSize={fontSize}
        fontWeight="900"
        fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
        letterSpacing="-0.6"
      >
        {label}
      </text>
    </svg>
  );
};

// Curly braces "{}" for JSON / JSONC / JSON5
const JsonBracesGlyph = ({ size = 16, className = "text-amber-400" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={`shrink-0 ${className}`}
    aria-hidden="true"
  >
    <path
      d="M8.5 5.5C6.8 5.5 6 6.3 6 7.8v2.2c0 1-.6 1.7-1.6 2 1 .3 1.6 1 1.6 2v2.2c0 1.5.8 2.3 2.5 2.3"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15.5 5.5c1.7 0 2.5.8 2.5 2.3v2.2c0 1 .6 1.7 1.6 2-1 .3-1.6 1-1.6 2v2.2c0 1.5-.8 2.3-2.5 2.3"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Angle brackets "<>" for HTML / XML / Vue / Svelte
const HtmlBracketsGlyph = ({ size = 16, className = "text-orange-400" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={`shrink-0 ${className}`}
    aria-hidden="true"
  >
    <path
      d="M8.5 8 4 12l4.5 4M15.5 8l4.5 4-4.5 4"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Hash "#" for CSS / SCSS / SASS / LESS / Stylus
const HashGlyph = ({ size = 16, className = "text-violet-400" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={`shrink-0 ${className}`}
    aria-hidden="true"
  >
    <path
      d="M9.5 5 7.5 19M16.5 5l-2 14M5 9.5h14M4 14.5h14"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const isComposeFile = (name) =>
  name.includes("docker-compose") || name.includes("compose.");

const isEnvFile = (name) =>
  name === ".env" || name.startsWith(".env.");

const isDockerFile = (name) =>
  name === "dockerfile" ||
  name.startsWith("dockerfile.") ||
  name.endsWith(".dockerfile") ||
  name === ".dockerignore" ||
  isComposeFile(name);

// for files colors decoration
export const getFileColor = (name = "") => {
  const normalized = name.toLowerCase().trim();

  if (isEnvFile(normalized)) {
    return "text-amber-300";
  }

  if (isComposeFile(normalized)) {
    return "text-cyan-400";
  }

  if (isDockerFile(normalized)) {
    return "text-sky-400";
  }

  const exactMap = {
    ".gitignore": "text-zinc-400",
    ".gitattributes": "text-zinc-400",
    ".gitmodules": "text-zinc-400",
    ".npmrc": "text-rose-400",
    ".nvmrc": "text-emerald-400",
    ".prettierrc": "text-pink-400",
    ".prettierrc.json": "text-pink-400",
    ".prettierrc.js": "text-pink-400",
    ".prettierrc.yml": "text-pink-400",
    ".prettierrc.yaml": "text-pink-400",
    ".editorconfig": "text-zinc-400",
    "package.json": "text-amber-400",
    "package-lock.json": "text-amber-500/80",
    "pnpm-lock.yaml": "text-amber-400",
    "pnpm-workspace.yaml": "text-amber-400",
    "yarn.lock": "text-sky-400",
    "bun.lockb": "text-rose-300",
    "tsconfig.json": "text-blue-400",
    "tsconfig.app.json": "text-blue-400",
    "tsconfig.node.json": "text-blue-400",
    "jsconfig.json": "text-yellow-400",
    "readme": "text-sky-400",
    "readme.md": "text-sky-400",
    "changelog.md": "text-emerald-400",
    "license": "text-amber-300",
    "license.md": "text-amber-300",
    "makefile": "text-orange-400",
    "procfile": "text-violet-400",
    "vercel.json": "text-zinc-200",
    "netlify.toml": "text-teal-400",
    "next.config.js": "text-zinc-200",
    "next.config.mjs": "text-zinc-200",
    "next.config.ts": "text-blue-400",
    "tailwind.config.js": "text-cyan-400",
    "tailwind.config.ts": "text-cyan-400",
    "postcss.config.js": "text-rose-400",
    "postcss.config.cjs": "text-rose-400",
  };

  if (exactMap[normalized]) {
    return exactMap[normalized];
  }

  if (normalized.startsWith("eslint.config.")) {
    return "text-indigo-400";
  }

  if (normalized.startsWith("vite.config.")) {
    return "text-amber-400";
  }

  if (normalized.startsWith("vitest.config.") || normalized.startsWith("jest.config.")) {
    return "text-lime-400";
  }

  const parts = normalized.split(".");
  const ext = parts.length > 1 ? parts.pop() : "";

  const extMap = {
    // JS / TS / React / Frameworks
    js: "text-yellow-400",
    mjs: "text-yellow-400",
    cjs: "text-yellow-400",
    jsx: "text-cyan-400",
    ts: "text-blue-400",
    mts: "text-blue-400",
    cts: "text-blue-400",
    tsx: "text-sky-400",
    vue: "text-emerald-400",
    svelte: "text-orange-500",
    astro: "text-orange-400",

    // Web & Styling
    html: "text-orange-400",
    htm: "text-orange-400",
    css: "text-violet-400",
    scss: "text-pink-400",
    sass: "text-pink-400",
    less: "text-indigo-400",
    styl: "text-lime-400",

    // Data, Config & Schemas
    json: "text-amber-400",
    jsonc: "text-amber-400",
    json5: "text-amber-300",
    yaml: "text-rose-400",
    yml: "text-rose-400",
    toml: "text-teal-300",
    xml: "text-orange-300",
    ini: "text-zinc-400",
    conf: "text-zinc-400",
    cfg: "text-zinc-400",
    properties: "text-zinc-400",
    env: "text-amber-300",
    graphql: "text-pink-500",
    gql: "text-pink-500",
    prisma: "text-teal-400",

    // Docs & Spreadsheets
    md: "text-sky-400",
    mdx: "text-cyan-300",
    txt: "text-zinc-400",
    rst: "text-zinc-300",
    pdf: "text-red-400",
    csv: "text-emerald-400",
    tsv: "text-emerald-400",
    xlsx: "text-emerald-500",
    xls: "text-emerald-500",

    // Backend, Systems & Scripting
    py: "text-emerald-400",
    pyw: "text-emerald-400",
    java: "text-orange-500",
    kt: "text-violet-400",
    kts: "text-violet-400",
    c: "text-blue-300",
    h: "text-blue-300",
    cpp: "text-blue-500",
    cc: "text-blue-500",
    cxx: "text-blue-500",
    hpp: "text-blue-400",
    cs: "text-purple-400",
    go: "text-cyan-300",
    rs: "text-amber-500",
    php: "text-indigo-400",
    rb: "text-rose-500",
    swift: "text-orange-400",
    dart: "text-sky-400",
    lua: "text-blue-400",
    r: "text-sky-300",
    scala: "text-red-400",
    sh: "text-lime-400",
    bash: "text-lime-400",
    zsh: "text-lime-400",
    fish: "text-emerald-300",
    ps1: "text-blue-400",
    bat: "text-zinc-300",
    cmd: "text-zinc-300",

    // Databases & Cloud / IaC
    sql: "text-teal-400",
    sqlite: "text-sky-400",
    sqlite3: "text-sky-400",
    db: "text-teal-400",
    tf: "text-purple-400",
    tfvars: "text-purple-300",
    hcl: "text-purple-400",

    // Media, Fonts & Assets
    png: "text-pink-400",
    jpg: "text-pink-400",
    jpeg: "text-pink-400",
    webp: "text-fuchsia-400",
    gif: "text-purple-300",
    svg: "text-amber-300",
    ico: "text-pink-300",
    avif: "text-pink-400",
    bmp: "text-pink-300",
    mp4: "text-rose-400",
    webm: "text-rose-400",
    mov: "text-rose-400",
    mp3: "text-violet-300",
    wav: "text-violet-300",
    ogg: "text-violet-300",
    woff: "text-zinc-300",
    woff2: "text-zinc-300",
    ttf: "text-zinc-300",
    otf: "text-zinc-300",
    eot: "text-zinc-300",

    // Archives, Certs & Lockfiles
    zip: "text-zinc-400",
    tar: "text-zinc-400",
    gz: "text-zinc-400",
    tgz: "text-zinc-400",
    bz2: "text-zinc-400",
    xz: "text-zinc-400",
    "7z": "text-zinc-400",
    rar: "text-zinc-400",
    lock: "text-zinc-500",
    pem: "text-amber-300",
    crt: "text-amber-300",
    key: "text-amber-300",
    log: "text-zinc-500",
  };

  return extMap[ext] || "text-zinc-300";
};

// for folder colors decoration
export const getFolderColor = (name = "") => {
  const key = name.toLowerCase().trim();

  const map = {
    src: "text-sky-400",
    app: "text-sky-400",
    public: "text-emerald-400",
    static: "text-emerald-400",
    images: "text-pink-400",
    img: "text-pink-400",
    assets: "text-pink-400",
    media: "text-pink-400",
    css: "text-violet-400",
    styles: "text-violet-400",
    js: "text-yellow-400",
    scripts: "text-yellow-400",
    components: "text-sky-400",
    pages: "text-sky-400",
    routes: "text-cyan-400",
    controllers: "text-amber-400",
    models: "text-emerald-400",
    schemas: "text-teal-400",
    services: "text-indigo-400",
    middlewares: "text-orange-400",
    utils: "text-amber-400",
    helpers: "text-amber-400",
    hooks: "text-teal-400",
    config: "text-zinc-400",
    configs: "text-zinc-400",
    docker: "text-sky-400",
    k8s: "text-blue-400",
    kubernetes: "text-blue-400",
    tests: "text-lime-400",
    test: "text-lime-400",
    __tests__: "text-lime-400",
    spec: "text-lime-400",
    api: "text-cyan-400",
    lib: "text-violet-300",
    types: "text-blue-400",
    node_modules: "text-zinc-600",
    ".git": "text-orange-500",
    ".github": "text-sky-400",
    ".vscode": "text-blue-400",
    dist: "text-zinc-500",
    build: "text-zinc-500",
    out: "text-zinc-500",
    coverage: "text-zinc-500",
  };

  return map[key] || "text-sky-400";
};

// for file icons with clear VS Code-like glyphs and colors
export const getFileIcon = (name = "", size = 16) => {
  const normalized = name.toLowerCase().trim();
  const color = getFileColor(name);

  if (isEnvFile(normalized)) {
    return <FileKey size={size} className={`shrink-0 ${color}`} />;
  }

  if (isComposeFile(normalized)) {
    return <Container size={size} className={`shrink-0 ${color}`} />;
  }

  if (isDockerFile(normalized)) {
    return <Container size={size} className={`shrink-0 ${color}`} />;
  }

  if (
    normalized === ".gitignore" ||
    normalized === ".gitattributes" ||
    normalized === ".gitmodules"
  ) {
    return <GitBranch size={size} className={`shrink-0 ${color}`} />;
  }

  if (normalized === ".editorconfig" || normalized === ".npmrc" || normalized === ".nvmrc") {
    return <Cog size={size} className={`shrink-0 ${color}`} />;
  }

  if (normalized.startsWith(".prettierrc")) {
    return <Sparkles size={size} className={`shrink-0 ${color}`} />;
  }

  if (normalized.startsWith("eslint.config.")) {
    return <Shield size={size} className={`shrink-0 ${color}`} />;
  }

  if (normalized.startsWith("vite.config.")) {
    return <Zap size={size} className={`shrink-0 ${color}`} />;
  }

  if (normalized === "readme" || normalized === "readme.md" || normalized === "changelog.md") {
    return <Info size={size} className={`shrink-0 ${color}`} />;
  }

  if (normalized === "package.json") {
    return <Package size={size} className={`shrink-0 ${color}`} />;
  }

  if (
    normalized === "package-lock.json" ||
    normalized === "yarn.lock" ||
    normalized === "pnpm-lock.yaml" ||
    normalized === "bun.lockb"
  ) {
    return <FileLock size={size} className={`shrink-0 ${color}`} />;
  }

  if (normalized === "tsconfig.json" || normalized === "tsconfig.app.json" || normalized === "tsconfig.node.json") {
    return <TextGlyph label="TS" size={size} className="text-blue-400" />;
  }

  if (normalized === "jsconfig.json") {
    return <TextGlyph label="JS" size={size} className="text-yellow-400" />;
  }

  const parts = normalized.split(".");
  const ext = parts.length > 1 ? parts.pop() : "";

  switch (ext) {
    case "jsx":
    case "tsx":
      return <ReactAtomIcon size={size} className={color} />;
    case "js":
    case "mjs":
    case "cjs":
      return <TextGlyph label="JS" size={size} className={color} />;
    case "ts":
    case "mts":
    case "cts":
      return <TextGlyph label="TS" size={size} className={color} />;
    case "json":
    case "jsonc":
    case "json5":
      return <JsonBracesGlyph size={size} className={color} />;
    case "html":
    case "htm":
    case "xml":
    case "vue":
    case "svelte":
    case "astro":
      return <HtmlBracketsGlyph size={size} className={color} />;
    case "css":
    case "scss":
    case "sass":
    case "less":
    case "styl":
      return <HashGlyph size={size} className={color} />;
    case "yaml":
    case "yml":
      return <TextGlyph label="YML" size={size} className={color} />;
    case "toml":
      return <TextGlyph label="TOML" size={size} className={color} />;
    case "py":
    case "pyw":
      return <TextGlyph label="PY" size={size} className={color} />;
    case "go":
      return <TextGlyph label="GO" size={size} className={color} />;
    case "rs":
      return <TextGlyph label="RS" size={size} className={color} />;
    case "java":
      return <TextGlyph label="JAVA" size={size} className={color} />;
    case "php":
      return <TextGlyph label="PHP" size={size} className={color} />;
    case "rb":
      return <TextGlyph label="RB" size={size} className={color} />;
    case "sql":
      return <TextGlyph label="SQL" size={size} className={color} />;
    case "graphql":
    case "gql":
      return <TextGlyph label="GQL" size={size} className={color} />;
    case "tf":
    case "tfvars":
    case "hcl":
      return <TextGlyph label="TF" size={size} className={color} />;
    default:
      break;
  }

  const extIconMap = {
    env: FileKey,
    ini: FileCog,
    conf: FileCog,
    cfg: FileCog,
    properties: FileCog,
    prisma: FileDatabase,
    sqlite: FileDatabase,
    sqlite3: FileDatabase,
    db: FileDatabase,
    md: FileText,
    mdx: FileText,
    txt: FileText,
    rst: FileText,
    pdf: FileText,
    csv: FileSpreadsheet,
    tsv: FileSpreadsheet,
    xlsx: FileSpreadsheet,
    xls: FileSpreadsheet,
    c: FileCode,
    h: FileCode,
    cpp: FileCode,
    cc: FileCode,
    cxx: FileCode,
    hpp: FileCode,
    cs: FileCode,
    kt: FileCode,
    kts: FileCode,
    swift: FileCode,
    dart: FileCode,
    lua: FileCode,
    r: FileCode,
    scala: FileCode,
    sh: FileTerminal,
    bash: FileTerminal,
    zsh: FileTerminal,
    fish: FileTerminal,
    ps1: Terminal,
    bat: Terminal,
    cmd: Terminal,
    png: FileImage,
    jpg: FileImage,
    jpeg: FileImage,
    webp: FileImage,
    gif: FileImage,
    svg: FileImage,
    ico: FileImage,
    avif: FileImage,
    bmp: FileImage,
    mp4: FileCode,
    webm: FileCode,
    mov: FileCode,
    mp3: FileCode,
    wav: FileCode,
    ogg: FileCode,
    woff: FileText,
    woff2: FileText,
    ttf: FileText,
    otf: FileText,
    eot: FileText,
    zip: FileArchive,
    tar: FileArchive,
    gz: FileArchive,
    tgz: FileArchive,
    bz2: FileArchive,
    xz: FileArchive,
    "7z": FileArchive,
    rar: FileArchive,
    lock: FileLock,
    pem: FileKey,
    crt: FileKey,
    key: FileKey,
    log: FileText,
  };

  const Icon = extIconMap[ext] || Braces;
  const FallbackIcon = ext ? extIconMap[ext] || File : File;
  return <FallbackIcon size={size} className={`shrink-0 ${color}`} />;
};

// for folder icons with matching colors
export const getFolderIcon = (name = "", isOpen = false, size = 16) => {
  const color = getFolderColor(name);
  const Icon = isOpen ? FolderOpen : FolderClosed;
  return <Icon size={size} className={`shrink-0 ${color}`} />;
};