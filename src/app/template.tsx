// Re-mounts on every navigation, which replays the page fade.
export default function Template({ children }) {
  return <div className="page-in">{children}</div>;
}
