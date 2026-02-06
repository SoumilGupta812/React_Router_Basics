import { NavLink } from "react-router-dom";
import classes from "./MainNav.module.css";
export default function MainNav() {
  return (
    <header className={classes.header}>
      <nav>
        <ul className={classes.list}>
          <li>
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? classes.active : " ")}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/account"
              className={({ isActive }) => (isActive ? classes.active : " ")}
            >
              Account
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
