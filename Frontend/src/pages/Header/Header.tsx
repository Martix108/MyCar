import "./Header.css";
import logo from "../../assets/Logo-strony.png";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

export default function Header() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = async () => {
        await logout();
        navigate("/");
    };

    const hideUserPanelButton = location.pathname === "/userpanel";

    return (
        <header>
            <div className="logo">
                <Link to="/">
                    <img src={logo} alt="MyCar logo" />
                </Link>
            </div>
            <div className="header-buttons">
                {user ? (
                    <>
                        {user.isAdmin && (
                            <Link to="/admin-panel" className="admin-header-button">
                                Panel Admina
                            </Link>
                        )}

                        {!hideUserPanelButton && (
                            <Link to="/userpanel" className="auth-button">
                                Panel Użytkownika
                            </Link>
                        )}

                        {hideUserPanelButton && (
                            <Link to="/add-advertisement" className="ad-button">
                                Dodaj ogłoszenie
                            </Link>
                        )}

                        <button onClick={handleLogout} className="auth-button">
                            Wyloguj się
                        </button>

                    </>
                ) : (
                    <Link to="/logowanie" className="auth-button">
                        Zaloguj się | Zarejestruj się
                    </Link>
                )}
            </div>
        </header>
    );
}