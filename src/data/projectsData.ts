import { Project, TagCategories } from "../types";

export const projectsData: Project[] = [
  {
    id: "project-001",
    title: "力触覚提示デバイス ＆ 3Dクレーンシミュレータ",
    description:
      "皮膚伸張刺激（Skin Stretch）と腱振動刺激を組み合わせ、人間の錯覚（運動錯覚）を誘発するプロトタイプデバイスおよびUnityによるリアルタイムシミュレータ。",
    thumbnail: "/assets/images/kinesthetic-illusion-dev.png",
    tags: ["電子工作", "Unity", "C#", "ESP32"],
    targetTypes: ["電子工作"],
    technologies: ["Unity", "C#", "ESP32"],
    links: {
      github: "https://github.com/",
      youtube: "https://youtube.com/",
    },
    date: "2026-02",
  },
  {
    id: "project-002",
    title: "カスタム・レバーレスアーケードコントローラー",
    description:
      "3Dプリンターで独自のボタン配置と筐体を設計・出力し、RasPico/Arduinoベースで低遅延入力（Street Fighter 6 Masterランクでの実戦検証済）を実現したハードウェアカスタム。",
    thumbnail: "/assets/images/leverless-controller.png",
    tags: ["電子工作", "機構設計", "SOLIDWORKS", "Arduino"],
    targetTypes: ["電子工作", "機構設計"],
    technologies: ["SOLIDWORKS", "Arduino"],
    links: {
      x: "https://x.com/",
      github: "https://github.com/",
    },
    date: "2026-04",
  },
  {
    id: "project-003",
    title: "DigiGame Expo 2025 出展インディーゲーム",
    description:
      "秋葉原UDXにて開催されたデジゲー博2025に出展。独自ハードウェアと連携するクロスプラットフォーム対応の体験型シミュレーションゲーム。",
    thumbnail: "/assets/images/digigame2025.png",
    tags: ["PCゲーム", "UE5", "Blender", "GitHub"],
    targetTypes: ["PCゲーム"],
    technologies: ["UE5", "Blender", "GitHub"],
    links: {
      youtube: "https://youtube.com/",
    },
    date: "2025-11",
  },
];

// Extract all unique tags grouped by 2 categories
export const TAG_CATEGORIES: TagCategories = {
  タグ: ["PCゲーム", "電子工作", "CGモデリング", "機構設計", "WEBサイト", "動画作成"],
  "活用分野 / 使用技術": [
    "Kicad",
    "GitHub",
    "SOLIDWORKS",
    "Arduino",
    "M5StackAtomLite",
    "ESP32",
    "Blender",
    "UE5",
    "Unity",
  ],
};

export default projectsData;
