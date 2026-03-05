export interface MenuItem {
  label: string;
  headerTitle: string;
}

export interface SocialItem {
  label: string;
  url: string;
}

export const menuItems: MenuItem[] = [
  { label: "Home", headerTitle: "Hello World" },
  { label: "About", headerTitle: "About" },
  { label: "Work", headerTitle: "Work" },
  { label: "Contact", headerTitle: "Contact" },
];

export const socialItems: SocialItem[] = [
  { label: "Twitter / X", url: "https://x.com" },
  { label: "GitHub", url: "https://github.com" },
  { label: "LinkedIn", url: "https://linkedin.com" },
];
