/**
 * Central configuration for the Scorpion81 developer website.
 * You can edit this file directly OR use the built-in /admin/ page to
 * adjust settings with live preview, then download/replace this file.
 */
window.SCORPION81_CONFIG = {
  brandName: "Scorpion81",
  supportEmail: "support@scorpion81.com",
  githubUrl: "https://github.com/quynh-hai/scorpion81",
  lastUpdated: "2026-12-26",
  defaultLang: "en",
  supportedLangs: ["en", "vi"],
  overrides: {
    en: {
      homeEyebrow: "",
      homeSubtitle: "",
      supportResponse: "",
    },
    vi: {
      homeEyebrow: "",
      homeSubtitle: "",
      supportResponse: "",
    },
  },
  apps: [
    {
      id: "checklist",
      name: "Checklist",
      slug: "checklist/",
      privacySlug: "checklist/privacy/",
      icon: "assets/img/checklist-icon.svg",
      status: "live",
      hasAccount: true,
      platforms: ["iOS", "Android"],
      appStoreUrl: "",
      playStoreUrl: "",
      descEn:
        "A clean and lightweight checklist app to organize daily tasks, travel packing, shopping lists, and recurring routines — sync seamlessly or keep it simple.",
      descVi:
        "Ứng dụng Checklist gọn nhẹ giúp bạn quản lý việc cần làm hằng ngày, hành lý du lịch, danh sách mua sắm và các quy trình lặp lại một cách trực quan.",
    },
  ],
};
