import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../ui/Button";
import { useAuth } from "../../context/AuthContext";
import "./Header.css";

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();
  const onApp = location.pathname === "/app";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link to="/" className="brand">
          BolSetu
        </Link>

        <div className="site-header-actions">
          {onApp && (
            <Link to="/">
              <Button variant="ghost">← Home</Button>
            </Link>
          )}

          {!onApp && isAuthenticated && (
            <Link to="/app">
              <Button variant="primary">Try it</Button>
            </Link>
          )}

          {!isAuthenticated && (
            <>
              <Link to="/login">
                <Button variant="ghost">Log in</Button>
              </Link>
              <Link to="/register">
                <Button variant="primary">Sign up</Button>
              </Link>
            </>
          )}

          {isAuthenticated && (
            <div className="user-menu">
              <span className="user-name">{user?.name}</span>
              <Button variant="ghost" onClick={handleLogout}>
                Log out
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
