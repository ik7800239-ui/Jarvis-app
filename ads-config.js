/**
 * JARVIS AI & JarvisOS Web Ads Configuration
 * Clean Family-Safe Monetag Zones + Google AdSense (No 18+, No Popunders)
 * Also parsed dynamically by JARVIS AI & JarvisOS Android LevelPlayAdsManager for Sponsor Fallback.
 */
window.JARVIS_WEB_ADS = {
  // App & Release Metadata (Dual-App Portal + Web App + Linux .deb)
  apkVersion: "6.9.6",
  apkSize: "22.6 MB",
  apkUrl: "https://github.com/ik7800239-ui/Jarvis-app/releases/download/v8.3.5/Jarvis-AI-v6.9.6.apk",
  jarvisOsVersion: "8.3.5",
  jarvisOsSize: "15.7 MB",
  jarvisOsApkUrl: "https://github.com/ik7800239-ui/Jarvis-app/releases/download/v8.3.5/JarvisOS-v8.3.5.apk",
  linuxDebVersion: "1.2.19",
  linuxDebSize: "2.1 MB",
  linuxDebUrl: "https://github.com/ik7800239-ui/Jarvis-app/releases/download/v8.3.5/jarvis-os_1.2.19_all.deb",
  itchUrl: "https://ik7800239-ui.itch.io/jarvis-ai",
  releaseTag: "v8.3.5",
  commentsRepo: "ik7800239-ui/Jarvis-app",
  commentsIssueNumber: 1,
  downloadCountdownSec: 5,

  // Safety Policy (Strictly Family-Safe, Zero 18+, Zero Popunders)
  familySafeOnly: true,
  allowPopunders: false,
  blockedCategories: ["adult_18_plus", "dating", "gambling", "popunder"],
  triggerOnButtonClick: true,
  directLinkOnAction: true,
  buttonCooldownMs: 350,
  directLinkCooldownMs: 2800,
  autoRotateIntervalMs: 8500,

  // Option A: Monetag Family-Safe Web Ads (Sites 3623133 / 3630717)
  monetagMetaContent: "",
  monetagSiteId: "3623133",
  monetagTargetSiteId: "3630717",
  monetagVignetteZoneId: "12497793",
  monetagVignetteSrc: "https://n6wxm.com/vignette.min.js",
  monetagInPageZoneId: "12524999",
  monetagInPagePushSrc: "https://nap5k.com/tag.min.js",
  monetagPushSwZoneId: "12524999",
  monetagPushSw: "./sw.js",
  monetagMultitagSrc: "",
  monetagDirectLinkUrl: "https://uplcm.com/4/12492518",
  monetagDirectLinkUrls: [
    "https://uplcm.com/4/12492518",
    "https://uplcm.com/4/12492690"
  ],
  monetagExtraZones: [
    { zoneId: "12525001", src: "https://nap5k.com/tag.min.js" },
    { zoneId: "12506055", src: "https://nap5k.com/tag.min.js" },
    { zoneId: "12506058", src: "https://nap5k.com/tag.min.js" },
    { zoneId: "12497795", src: "https://n6wxm.com/vignette.min.js" }
  ],

  // Option B: Google AdSense Auto Ads + Display Units
  adsenseClient: "ca-pub-3655810715323809",
  adsenseTopSlot: "",
  adsenseMidSlot: "",
  adsenseModalSlot: "",
  adsenseAnchorSlot: "",

  // Option C: Alternative Clean Direct Fallback Hook
  pagePushScriptUrl: "",
  socialBarScriptUrl: "",
  directLinkUrl: "https://uplcm.com/4/12492690"
};
