import { Link, NavLink, useNavigate } from "react-router-dom";

import { ThemeSwitcher } from "./ThemeSwitcher";
import { cartCount, useAppStore } from "../features/store";

export function Header() {
  const cart = useAppStore((state) => state.cart);
  const user = useAppStore((state) => state.user);
  const logout = useAppStore((state) => state.logout);
  const navigate = useNavigate();

  return (
    <header className="app-header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden="true" />
          <span>
            <strong>Indian Souvenir</strong>
            <small>Handpicked cultural keepsakes</small>
          </span>
        </Link>

        <nav className="nav-links">
          <NavLink to="/" className="nav-item">Shop</NavLink>
          <NavLink to="/cart" className="nav-item">Cart ({cartCount(cart)})</NavLink>
          {user ? (
            <button
              className="btn btn-outline"
              type="button"
              onClick={() => {
                logout();
                navigate("/");
              }}
            >
              Logout
            </button>
          ) : (
            <NavLink to="/login" className="nav-item">Login</NavLink>
          )}
        </nav>

        <ThemeSwitcher />
      </div>
    </header>
  );
}
