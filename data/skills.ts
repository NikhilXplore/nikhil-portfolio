export interface SkillCategory {
  title: string;
  categoryKey: string;
  skills: {
    name: string;
    description?: string;
  }[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    categoryKey: "languages",
    skills: [
      { name: "C++", description: "C++17, STL, Algorithms & Systems" },
      { name: "Python", description: "Data Scripting & Computer Vision" },
      { name: "Java", description: "OOP & Database Applications" },
      { name: "JavaScript", description: "ES6+, DOM & Extension APIs" },
      { name: "SQL", description: "Relational Queries & Schema Design" },
    ],
  },
  {
    title: "Web Technologies",
    categoryKey: "web",
    skills: [
      { name: "HTML", description: "Semantic Document Structure" },
      { name: "CSS", description: "Modern Styling & Responsive Layouts" },
      { name: "JavaScript", description: "Client-side interactivity & Canvas" },
    ],
  },
  {
    title: "Databases",
    categoryKey: "database",
    skills: [
      { name: "MySQL", description: "Relational Database Management" },
      { name: "SQL", description: "Query Optimization & CRUD operations" },
    ],
  },
  {
    title: "Developer Tools",
    categoryKey: "tools",
    skills: [
      { name: "Git", description: "Version Control & Branching" },
      { name: "GitHub", description: "Repository & Workflow Management" },
      { name: "WSL", description: "Windows Subsystem for Linux" },
      { name: "Linux", description: "Command Line & Shell Environments" },
      { name: "VS Code Extension API", description: "Editor Workspace & Text Manipulation" },
    ],
  },
  {
    title: "Data & Computer Vision",
    categoryKey: "cv",
    skills: [
      { name: "NumPy", description: "Multidimensional Array Computations" },
      { name: "Matplotlib", description: "Data Plotting & Visualization" },
      { name: "OpenCV", description: "Image Processing & Frame Manipulation" },
    ],
  },
];
