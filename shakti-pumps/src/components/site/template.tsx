/** Re-mounts on every navigation inside the site, so the page fades/slides in (CSS .page-in in globals.css). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
