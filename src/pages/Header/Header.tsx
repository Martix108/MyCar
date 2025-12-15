import "./Header.css";
import logo from "../../assets/Logo-strony.png";

export default function Header() {
    return (
        <header>
            <div className="logo">
                <a href="/">
                    <img src={logo} alt="MyCar logo"/>
                </a>
            </div>
            <a href="/logowanie" className="auth-button">
                Zaloguj się | Zarejestruj się
            </a>
        </header>
    );
}