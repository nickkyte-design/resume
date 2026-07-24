export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Resume", href: "/" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Project Involvement", href: "/project-involvement" },
  { label: "GitHub", href: "/github" },
];
