import type { TitlePresetName, TitlePresetOptionsMap } from "titlefx";

export type Example<TName extends TitlePresetName = TitlePresetName> = {
  id: string;
  label: string;
  preset: TName;
  options: TitlePresetOptionsMap[TName];
};

export const examples: Example[] = [
  {
    id: "site-default",
    label: "Default",
    preset: "default",
    options: {
      context: "Homepage",
      brand: "My site",
      icon: `/titlefx/favicon.svg`,
    },
  },
  {
    id: "site-with-check",
    label: "With check",
    preset: "default",
    options: {
      context: "Homepage",
      brand: "My site",
      icon: `/titlefx/favicon-placeholder.svg`,
      status: "success",
    },
  },
  {
    id: "spotify",
    label: "Spotify",
    preset: "media",
    options: {
      content: "Blinding Lights",
      author: "The Weeknd",
      brand: "Spotify",
      animate: true,
      animation: "loop",
      speed: "normal",
      icon: `/titlefx/spotify-icon.svg`,
    },
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    preset: "notifications",
    options: {
      count: 7,
      brand: "WhatsApp",
      context: "Lucas",
      status: "warning",
      prefix: "💬",
      icon: `/titlefx/whatsapp-icon.svg`,
    },
  },
  {
    id: "gmail",
    label: "Gmail",
    preset: "custom",
    options: {
      template: "Inbox ({count}) - {email} - {brand}",
      count: "8.456",
      email: "me@example.com",
      brand: "Gmail",
      icon: `/titlefx/google-icon.svg`,
    },
  },
  {
    id: "instagram",
    label: "Instagram",
    preset: "notifications",
    options: {
      count: 4,
      brand: "Instagram",
      context: "New notifications",
      prefix: "📸",
      icon: `/titlefx/ig-icon.svg`,
    },
  },
  {
    id: "tinder",
    label: "Tinder",
    preset: "notifications",
    options: {
      prefix: "🔥",
      count: 3,
      brand: "Tinder",
      context: "New match",
      suffix: "❤️😍🥰",
      animate: true,
      animation: "blink",
      speed: "fast",
      icon: `/titlefx/tinder-icon.svg`,
    },
  },
  {
    id: "installer-progress",
    label: "uTorrent",
    preset: "progress",
    options: {
      count: 42,
      brand: "uTorrent",
      context: "Downloading",
      icon: `/titlefx/utorrent-icon.svg`,
    },
  },
  {
    id: "github",
    label: "Github",
    preset: "custom",
    options: {
      template: "{pre}{context}{separator}{user}/{repo}@{branch}{suf}",
      user: "ganobrega",
      repo: "titlefx",
      branch: "17c4e2f",
      context: "Update version in package.json to 0.1.0",
      status: "warning",
      separator: " · ",
      icon: `/titlefx/github-icon-placeholder.svg`,
    },
  },
];
