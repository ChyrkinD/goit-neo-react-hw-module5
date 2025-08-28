import { NavLink } from "react-router-dom";
import clsx from "clsx";
import css from "./Navigation.module.css";

const buildLickClass = ({ isActive }) => {
  return clsx(css.link, isActive && css.active);
};

export default function AppBar() {
  return (
    <header className={css.header}>
      <nav className={css.nav}>
        <NavLink to="/" className={buildLickClass}>
          Home
        </NavLink>
        <NavLink to="/movies" className={buildLickClass}>
          Movies
        </NavLink>
      </nav>
    </header>
  );
}
