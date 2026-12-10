import { Link, useLocation } from "react-router-dom";

const pages = [
  { to: "/", emoji: "💒", title: "Home" },
  { to: "/object1", emoji: "⭐️", title: "Object 1" },
  { to: "/object2", emoji: "🍧", title: "Object 2" },
  { to: "/object3", emoji: "🪩", title: "Object 3" },
];

export default function Nav() {
  const location = useLocation();
  const onObjectPage = location.pathname.startsWith("/object");
  const visiblePages = pages.filter(({ to }) => to !== "/" || onObjectPage);

  return (
    <nav className="home-nav">
      {visiblePages.map(({ to, emoji, title }) => (
        <Link
          key={to}
          to={to}
          className="site-nav__link"
          aria-label={title}
          aria-current={location.pathname === to ? "page" : undefined}
        >
          <span className="site-nav__emoji" aria-hidden="true">{emoji}</span>
          <span className="site-nav__title" aria-hidden="true">{title}</span>
        </Link>
      ))}
    </nav>
    
  );

}
