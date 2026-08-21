import { createClient } from "microcms-js-sdk";
import { Project, MicroCMSArticle } from "../types";
import defaultProjectsData from "../data/projectsData";

const serviceDomain = process.env.REACT_APP_MICROCMS_SERVICE_DOMAIN || "berusu-portfolio";
const apiKey = process.env.REACT_APP_MICROCMS_API_KEY || "";

export const isMicroCMSConfigured = Boolean(apiKey && apiKey.trim() !== "");

// Initialize microCMS client
export const client = createClient({
  serviceDomain,
  apiKey,
});

// Master lists for auto-classification
export const KNOWN_TARGET_TAGS = [
  "PCゲーム",
  "電子工作",
  "CGモデリング",
  "モデリング",
  "機構設計",
  "WEBサイト",
  "動画作成",
  "Software",
  "Hardware",
  "Research",
  "Game",
];

export const KNOWN_TECH_TAGS = [
  "Kicad",
  "GitHub",
  "SOLIDWORKS",
  "Arduino",
  "M5StackAtomLite",
  "ESP32",
  "Blender",
  "UE5",
  "Unity",
  "C#",
  "Flutter",
  "3D Print",
];

// Helper: Check if string is an ISO date or timestamp
const isDateString = (str: string): boolean => {
  if (/^\d{4}-\d{2}-\d{2}/.test(str)) return true;
  if (/^\d{4}\/\d{2}\/\d{2}/.test(str)) return true;
  if (/^\d{4}年/.test(str)) return true;
  if (/^\d{4}$/.test(str)) return true; // Just a 4-digit year
  return false;
};

// Helper: Format date string to clean YYYY-MM
const formatCleanDate = (val?: string | number): string => {
  if (!val) return "";
  const str = String(val).trim();
  if (!str) return "";
  // Check ISO string
  const isoMatch = str.match(/^(\d{4})[-/](\d{2})/);
  if (isoMatch) {
    return `${isoMatch[1]}-${isoMatch[2]}`;
  }
  if (/^\d{4}$/.test(str)) {
    return str;
  }
  return str.slice(0, 10);
};

// Helper: Recursively extract strings from any nested value, ignoring dates & system values
const extractStrings = (value: any): string[] => {
  if (!value) return [];
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (!trimmed) return [];
    if (isDateString(trimmed)) return [];
    if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) return [];
    // If comma or newline separated
    if (trimmed.includes(",") || trimmed.includes("、") || trimmed.includes("\n")) {
      return trimmed
        .split(/[,、\n]/)
        .map((s) => s.trim())
        .filter((s) => s && !isDateString(s));
    }
    return [trimmed];
  }
  if (typeof value === "number") {
    // Numbers (e.g. year 2026) are not tags
    return [];
  }
  if (Array.isArray(value)) {
    return value.flatMap(extractStrings);
  }
  if (typeof value === "object" && value !== null) {
    // Check common object keys
    const candidates = [
      value.value,
      value.name,
      value.title,
      value.label,
      value.text,
      value.id,
    ];
    for (const c of candidates) {
      if (typeof c === "string" && c.trim() && !isDateString(c.trim()) && !c.startsWith("http")) {
        return [c.trim()];
      }
    }
    return Object.values(value).flatMap(extractStrings);
  }
  return [];
};

// Helper: Convert raw microCMS article into frontend Project model
export const normalizeMicroCMSArticle = (article: MicroCMSArticle): Project => {
  // Extract thumbnail URL
  let thumbnail = "";
  if (article.thumbnail) {
    if (typeof article.thumbnail === "string") {
      thumbnail = article.thumbnail.trim();
    } else if (article.thumbnail.url) {
      thumbnail = article.thumbnail.url.trim();
    }
  }

  const targetTypes: string[] = [];
  const technologies: string[] = [];

  // Exclude system / date / url keys
  const excludeKeys = new Set([
    "id", "createdAt", "updatedAt", "publishedAt", "revisedAt",
    "title", "description", "thumbnail", "content", "body",
    "githubUrl", "youtubeUrl", "zennUrl", "xUrl",
    "date", "year", "createdAtCustom", "作成日時", "年度",
  ]);

  // Scan every field in the article
  Object.entries(article).forEach(([key, val]) => {
    if (excludeKeys.has(key) || !val) return;

    const values = extractStrings(val);
    values.forEach((v) => {
      if (v.length > 30 || isDateString(v)) return;

      if (KNOWN_TARGET_TAGS.some((k) => k.toLowerCase() === v.toLowerCase())) {
        if (!targetTypes.includes(v)) targetTypes.push(v);
      } else if (KNOWN_TECH_TAGS.some((k) => k.toLowerCase() === v.toLowerCase())) {
        if (!technologies.includes(v)) technologies.push(v);
      } else {
        const lowerKey = key.toLowerCase();
        if (
          lowerKey.includes("tag") ||
          lowerKey.includes("target") ||
          lowerKey.includes("genre") ||
          lowerKey.includes("category") ||
          key.includes("タグ") ||
          key.includes("対象")
        ) {
          if (!targetTypes.includes(v)) targetTypes.push(v);
        } else {
          if (!technologies.includes(v)) technologies.push(v);
        }
      }
    });
  });

  // Extract clean date
  const rawDate =
    article.year ||
    article.createdAtCustom ||
    article.date ||
    article.publishedAt ||
    article.createdAt ||
    "";
  const date = formatCleanDate(rawDate);

  // Combined tags for search/filtering
  const combinedTags = Array.from(
    new Set([...targetTypes, ...technologies])
  );

  // Build links object
  const links: Record<string, string | undefined> = {};
  if (article.githubUrl) links.github = article.githubUrl;
  if (article.youtubeUrl) links.youtube = article.youtubeUrl;
  if (article.zennUrl) links.zenn = article.zennUrl;
  if (article.xUrl) links.x = article.xUrl;

  return {
    id: article.id,
    title: article.title,
    description: article.description || "",
    thumbnail,
    tags: combinedTags,
    targetTypes: targetTypes.length > 0 ? targetTypes : undefined,
    technologies: technologies.length > 0 ? technologies : undefined,
    year: article.year,
    content: article.content || article.body || "",
    links,
    date,
  };
};

// Fetch all articles from microCMS
export const fetchArticles = async (endpoint: string = "articles"): Promise<Project[]> => {
  if (!isMicroCMSConfigured) {
    console.warn(
      "[microCMS] REACT_APP_MICROCMS_API_KEY is not configured in .env. Using fallback local data."
    );
    return defaultProjectsData;
  }

  try {
    const response = await client.getList<MicroCMSArticle>({
      endpoint,
      queries: {
        limit: 50,
        orders: "-publishedAt",
      },
    });

    if (!response || !response.contents) {
      return defaultProjectsData;
    }

    return response.contents.map(normalizeMicroCMSArticle);
  } catch (error) {
    console.error("[microCMS] Failed to fetch articles from endpoint:", endpoint, error);
    if (endpoint === "articles") {
      try {
        const fallbackRes = await client.getList<MicroCMSArticle>({
          endpoint: "projects",
          queries: { limit: 50, orders: "-publishedAt" },
        });
        if (fallbackRes && fallbackRes.contents) {
          return fallbackRes.contents.map(normalizeMicroCMSArticle);
        }
      } catch (e) {
        console.error("[microCMS] Fallback to 'projects' also failed:", e);
      }
    }
    return defaultProjectsData;
  }
};
