export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
  external: boolean;
}

export interface Profile {
  nameZh: string;
  nameEn: string;
  handle: string;
  location: string;
  tagline: string;
  yearsOfExperience: number;
  bio: string;
  /**
   * 隐私默认留空；如需在页面公开邮箱，取消注释或填写后页面将自动展示联系入口。
   * 例如：email: "hello@example.com",
   */
  email?: string;
  avatar: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  deskVignette: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption: string;
  };
  catMascot: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  focusAreas: Array<{
    label: string;
    detail: string;
  }>;
  links: SocialLink[];
}

export const profile: Profile = {
  nameZh: "乐锦波",
  nameEn: "LeJinBo",
  handle: "@ljbclannad",
  location: "杭州",
  tagline: "杭州 · 8 年 Java 后端 & AI Agent 应用开发工程师",
  yearsOfExperience: 8,
  bio: "专注 Java 后端架构、Spring AI / ReAct Agent 编排与高可靠异步系统；业余也会打磨效率工具与像「隔壁有只猫」这样的 macOS 原生小作品。",
  // email: "",
  avatar: {
    src: "/images/avatar-pixel.jpg",
    alt: "乐锦波（LeJinBo）的像素风头像，佩戴眼镜、身穿深绿色毛衣",
    width: 1024,
    height: 1024,
  },
  deskVignette: {
    src: "/images/pixel-cat-desk.jpg",
    alt: "像素风格程序员书桌插画：笔记本电脑、咖啡、绿植与趴在键盘旁熟睡的橘猫",
    width: 1344,
    height: 756,
    caption: "书桌一角与《隔壁有只猫》的灵感日常",
  },
  catMascot: {
    src: "/images/cat-mascot.png",
    alt: "《隔壁有只猫》像素橘猫吉祥物",
    width: 1024,
    height: 1024,
  },
  focusAreas: [
    {
      label: "后端架构",
      detail: "Outbox 异步治理 / 幂等补偿 / 多端动态权限",
    },
    {
      label: "AI Agent",
      detail: "Spring AI / ReAct 编排 / HITL 恢复 / Eval",
    },
    {
      label: "独立作品",
      detail: "macOS 原生小应用与工程效率工具",
    },
  ],
  links: [
    {
      id: "github",
      label: "GitHub",
      handle: "github.com/ljbclannad",
      href: "https://github.com/ljbclannad",
      external: true,
    },
    {
      id: "catneighbor",
      label: "隔壁有只猫",
      handle: "cat.manbangbang.com",
      href: "https://cat.manbangbang.com",
      external: true,
    },
  ],
};
