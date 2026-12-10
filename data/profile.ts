export interface Profile {
  name: string;
  title: string;
  university: string;
  degree: string;
  graduation: string;
  email: string;
  github: string;
  linkedin: string;
  resume: string;
  bio: string;
  summary: string;
  personalTouch: string;
}

export const profile: Profile = {
  name: "Nikhil Kumar",
  title: "Computer Science Student & Software Developer",
  university: "NIT Patna",
  degree: "B.Tech in Computer Science & Engineering",
  graduation: "2028",

  email: "nikhilkumar258369@gmail.com",

  github: "https://github.com/NikhilXplore",
  linkedin: "https://www.linkedin.com/in/nikhil-kumar-7192aa323/",

  resume: "/resume/resume.pdf",

  bio: "I'm a Computer Science & Engineering student at NIT Patna, interested in understanding systems by building them.\n\nMy projects range from C++ physics simulations and Java/MySQL applications to VS Code extensions, computer vision experiments, and web development.\n\nI enjoy working close to the fundamentals — understanding the algorithms, data structures, APIs, rendering pipelines, and systems underneath the abstractions.",

  summary: "I build software to understand how things work — from physics simulation engines and developer tools to database-backed applications and computer vision projects.",

  personalTouch: "When I'm not building something, I'm usually learning, experimenting with new ideas, playing chess, or working on another side project."
};
