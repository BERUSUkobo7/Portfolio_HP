const projectsData = [
  {
    id: "project-001",
    title: "力触覚提示デバイス ＆ 3Dクレーンシミュレータ",
    description:
      "皮膚伸張刺激（Skin Stretch）と腱振動刺激を組み合わせ、人間の錯覚（運動錯覚）を誘発するプロトタイプデバイスおよびUnityによるリアルタイムシミュレータ。",
    thumbnail: "/assets/images/kinesthetic-illusion-dev.png",
    tags: ["Research", "Hardware", "Unity", "C#", "ESP32"],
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
    tags: ["Hardware", "3D Print", "Arduino"],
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
    tags: ["Game", "Software", "Unity", "Flutter"],
    links: {
      youtube: "https://youtube.com/",
    },
    date: "2025-11",
  },
];

// Extract all unique tags grouped by category
export const TAG_CATEGORIES = {
  Type: ["Software", "Hardware", "Research", "Game"],
  "Tech Stack": ["Flutter", "Unity", "C#", "ESP32", "Arduino", "3D Print"],
};

export default projectsData;
