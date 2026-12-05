import { Link, matchPath, useLocation } from "react-router";
import { paths } from "../../routes/paths.js";
import Logo from "../logo/Logo.jsx";

const isCreatePage = (pathname) => matchPath(paths.createGraduate, pathname) !== null;

/** Each link decides for itself whether it is the active one for the current URL. */
const navItems = [
  {
    label: "Home",
    to: paths.home,
    isActive: (pathname) => pathname === paths.home,
  },
  {
    // Also highlighted on the view and update pages, which belong to the list.
    label: "Graduate List",
    to: paths.graduates,
    isActive: (pathname) => pathname.startsWith(paths.graduates) && !isCreatePage(pathname),
  },
  {
    label: "Create Graduate",
    to: paths.createGraduate,
    isActive: isCreatePage,
  },
];

/** Top navigation shown on every page except the landing page. */
function Navbar() {
  const { pathname } = useLocation();

  return (
    <header className="site-header">
      <nav aria-label="Main" className="site-nav">
        <Logo />

        <ul className="nav-links">
          {navItems.map((item) => {
            const active = item.isActive(pathname);

            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  className={`text-pixel nav-link ${
                    active ? "nav-link-active" : ""
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
