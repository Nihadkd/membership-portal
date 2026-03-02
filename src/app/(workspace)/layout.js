import Link from "next/link";
import LogoutButton from "@/components/logout-button";
import { requirePageUser } from "@/server/auth/guards";

const navigation = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/members", label: "Medlemmer" },
];

export default async function WorkspaceLayout({ children }) {
  const user = await requirePageUser();

  return (
    <div className="workspace-shell">
      <aside className="sidebar">
        <div>
          <p className="sidebar-kicker">Membership SaaS</p>
          <h2>Membership Portal</h2>
        </div>
        <nav className="sidebar-nav">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="sidebar-footer">
          <strong>{user.name}</strong>
          <span>{user.email}</span>
          <span className="role-pill">{user.role}</span>
          <LogoutButton />
        </div>
      </aside>
      <main className="workspace-main">{children}</main>
    </div>
  );
}

