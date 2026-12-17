import { HiOutlineHome } from "react-icons/hi";
import { NavLink } from "react-router-dom";

function NavList({ children }) {
  return <ul className="flex flex-col gap-3">{children}</ul>;
}

function StyledNavLink({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [
          // Base layout, typography, spacing & transition (&:link, &:visited)
          "flex items-center gap-[1.2rem] text-md md:text-lg font-medium px-[2.4rem] py-[1.2rem] transition-all duration-300",

          // Nested SVG base styles (& svg)
          "[&_svg]:w-6 [&_svg]:h-6 [&_svg]:transition-all [&_svg]:duration-300",

          // Hover & active interaction states (&:hover, &:active, &:hover svg, &:active svg)
          "hover:text-gray-800 hover:bg-gray-50 hover:rounded-sm hover:[&_svg]:text-indigo-600",
          "active:text-gray-800 active:bg-gray-50 active:rounded-sm active:[&_svg]:text-indigo-600",

          // Conditional active route state vs. default inactive state (&.active)
          isActive
            ? "text-gray-800 bg-gray-50 rounded-sm [&_svg]:text-indigo-600"
            : "text-gray-600 [&_svg]:text-gray-400",
        ].join(" ")
      }
    >
      {children}
    </NavLink>
  );
}

function MainNav() {
  return (
    <nav>
      <NavList>
        <li>
          <StyledNavLink to="/dashboard">
            <HiOutlineHome /> <span>Home</span>
          </StyledNavLink>
        </li>
      </NavList>
    </nav>
  );
}

export default MainNav;
