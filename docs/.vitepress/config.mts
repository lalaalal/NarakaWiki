import { defineConfig } from "vitepress";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Naraka Wiki",
  description: "A Wiki for Naraka, a Minecraft mod featuring Herobrine.",

  locales: {
    root: {
      label: "English",
      lang: "en",
    },
    ko: {
      label: "한국어",
      lang: "ko",
      link: "/ko/",
      themeConfig: {
        outline: {
          level: [2, 3],
          label: "이 페이지 목차",
        },
        nav: [
          { text: "홈", link: "/ko/" },
          { text: "아이템", link: "/ko/items/" },
          { text: "블록", link: "/ko/blocks/" },
          { text: "보스", link: "/ko/bosses/" },
          { text: "설정", link: "/ko/configurations/" },
        ],
        sidebar: [
          {
            text: "아이템",
            collapsed: false,
            items: [{ text: "개요", link: "/ko/items/" }],
          },
          {
            text: "블록",
            collapsed: false,
            items: [{ text: "개요", link: "/ko/blocks/" }],
          },
          {
            text: "보스",
            collapsed: false,
            items: [
              { text: "개요", link: "/ko/bosses/" },
              {
                text: "히로빈",
                collapsed: false,
                items: [
                  { text: "소개", link: "/ko/bosses/herobrine/" },
                  { text: "페이즈 1", link: "/ko/bosses/herobrine/phase-1" },
                  { text: "페이즈 2", link: "/ko/bosses/herobrine/phase-2" },
                  { text: "페이즈 3", link: "/ko/bosses/herobrine/phase-3" },
                ],
              },
            ],
          },
          {
            text: "도전자",
            collapsed: false,
            items: [{ text: "개요", link: "/ko/challenger/" }],
          },
          {
            text: "설정",
            collapsed: false,
            items: [
              { text: "개요", link: "/ko/configurations/" },
              { text: "공통 설정", link: "/ko/configurations/common" },
              { text: "클라이언트 설정", link: "/ko/configurations/client" },
            ],
          },
        ],
      },
    },
  },

  themeConfig: {
    outline: {
      level: [2, 3],
    },
    nav: [
      { text: "Home", link: "/" },
      { text: "Items", link: "/items/" },
      { text: "Blocks", link: "/blocks/" },
      { text: "Bosses", link: "/bosses/" },
      { text: "Configurations", link: "/configurations/" },
    ],

    sidebar: [
      {
        text: "Items",
        collapsed: false,
        items: [{ text: "Overview", link: "/items/" }],
      },
      {
        text: "Blocks",
        collapsed: false,
        items: [{ text: "Overview", link: "/blocks/" }],
      },
      {
        text: "Bosses",
        collapsed: false,
        items: [
          { text: "Overview", link: "/bosses/" },
          {
            text: "Herobrine",
            collapsed: false,
            items: [
              { text: "Introduction", link: "/bosses/herobrine/" },
              { text: "Phase 1", link: "/bosses/herobrine/phase-1" },
              { text: "Phase 2", link: "/bosses/herobrine/phase-2" },
              { text: "Phase 3", link: "/bosses/herobrine/phase-3" },
            ],
          },
        ],
      },
      {
        text: "Challenger",
        collapsed: false,
        items: [{ text: "Overview", link: "/challenger/" }],
      },
      {
        text: "Configurations",
        collapsed: false,
        items: [
          { text: "Overview", link: "/configurations/" },
          { text: "Common", link: "/configurations/common" },
          { text: "Client", link: "/configurations/client" },
        ],
      },
    ],

    socialLinks: [
      { icon: "github", link: "https://github.com/lalaalal/Naraka" },
    ],
  },
});
