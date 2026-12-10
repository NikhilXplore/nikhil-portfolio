export interface SocialLink {
  name: string;
  url: string;
  icon: "github" | "linkedin" | "mail";
  label: string;
}

export const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/NikhilXplore",
    icon: "github",
    label: "github.com/NikhilXplore",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/nikhil-kumar-7192aa323/",
    icon: "linkedin",
    label: "linkedin.com/in/nikhil-kumar",
  },
  {
    name: "Email",
    url: "mailto:nikhilkumar258369@gmail.com",
    icon: "mail",
    label: "nikhilkumar258369@gmail.com",
  },
];
