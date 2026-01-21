import "./Header.css";
import logo from "../../assets/Logo-strony.png";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { likeApi } from "../../api";
import { useEffect, useMemo, useState } from "react";

export default function Header() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [isLiked, setIsLiked] = useState(false);
    const [loadingLike, setLoadingLike] = useState(false);

    const handleLogout = async () => {
        await logout();
        navigate("/");
    };

    const hideUserPanelButton = location.pathname === "/user-panel";
    const isAdPage = location.pathname === "/ad-page";

    const vehicleId = useMemo(() => {
      if (!isAdPage) return null;
      const params = new URLSearchParams(location.search);
      const id = params.get("id");
      return id ? Number(id) : null;
    }, [location, isAdPage]);

    useEffect(() => {
      if (!user || !vehicleId) return;

      const checkLike = async () => {
        try {
          const likes = await likeApi.getAll({
            userId: user.id,
            vehicleId,
          });
          setIsLiked(likes.length > 0);
        } catch (err) {
          console.error("Błąd sprawdzania polubienia", err);
        }
      };

      void checkLike();
    }, [user, vehicleId]);

  const toggleLike = async () => {
    if (!vehicleId || loadingLike) return;

    try {
      setLoadingLike(true);

      if (isLiked) {
        await likeApi.removeByVehicle(vehicleId);
        setIsLiked(false);
      } else {
        await likeApi.create({ vehicleId });
        setIsLiked(true);
      }
    } catch (err) {
      console.error("Błąd polubienia", err);
    } finally {
      setLoadingLike(false);
    }
  };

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

                        {isAdPage && vehicleId && (
                          <button
                            onClick={toggleLike}
                            className="ad-button"
                            disabled={loadingLike}
                          >
                            {isLiked ? "Usuń z polubionych" : "Dodaj do polubionych"}
                          </button>
                        )}

                        {!hideUserPanelButton && (
                            <Link to="/user-panel" className="auth-button">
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
                    <Link to="/login" className="auth-button">
                        Zaloguj się | Zarejestruj się
                    </Link>
                )}
            </div>
        </header>
    );
}