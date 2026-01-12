import {useEffect, useState} from "react";
import {useSearchParams, useNavigate} from "react-router-dom";
import Header from "../Header/Header.tsx";
import "./ChangeUserData.css"
import * as React from "react";

interface UserData {
    id: number;
    name: string;
    email: string;
    phone_number: string;
}

export default function ChangeUserData() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const userId = searchParams.get("id");

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(true);

    /* FUNKCJA DO POBIERANIA DANYCH */
    async function fetchUser() {
        if (!userId) {
            navigate("/");
            return;
        }

        setLoading(true);

        try {
            const res = await fetch(
                `http://localhost/Jancur-Projekt/get_user_data.php?id=${userId}`
            );
            const data: UserData | null = await res.json();

            if (!data) {
                setError("Nie znaleziono użytkownika.");
            } else {
                setName(data.name);
                setEmail(data.email);
                setPhone(data.phone_number);
                setPassword(""); // zawsze puste
            }
        } catch {
            setError("Błąd pobierania danych.");
        } finally {
            setLoading(false);
        }
    }

    /* start */
    useEffect(() => {
        fetchUser();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    /* submit */
    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");
        setSuccess("");

        try {
            const res = await fetch(
                "http://localhost/Jancur-Projekt/update_user_data.php",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        id: Number(userId),
                        name,
                        email,
                        phone_number: phone,
                        password,
                    }),
                }
            );

            const data = await res.json();

            if (data.success) {
                setSuccess(data.message);
                setPassword("");
            } else {
                setError(data.message);
            }
        } catch {
            setError("Błąd połączenia z serwerem.");
        }
    }

    /* RESET */
    function handleReset() {
        setError("");
        setSuccess("");
        fetchUser(); // 🔥 KLUCZ
    }

    if (loading) return <div>Ładowanie...</div>;

    return (
        <>
            <Header />

            <form className="main-container-user-data" onSubmit={handleSubmit}>
                <input type="text" className="main-container-input" placeholder="IMIĘ I NAZWISKO:" required value={name} onChange={(e) => setName(e.target.value)}/>
                <input type="password" className="main-container-input" placeholder="HASŁO:" required value={password} onChange={(e) => setPassword(e.target.value)}/>
                <input type="text" className="main-container-input" placeholder="EMAIL:" required value={email} onChange={(e) => setEmail(e.target.value)}/>
                <input type="text" className="main-container-input" placeholder="NUMER TELEFONU:" required value={phone} onChange={(e) => setPhone(e.target.value)}/>

                {success && (<div className="register-success">{success}</div>)}
                {error && (<div className="login-error">{error}</div>)}

                <div className="form-button">
                    <button type="button" className="form-button-red" onClick={handleReset}>ZRESETUJ DANE</button>
                    <button type="submit" className="form-button-green">ZMIEŃ DANE</button>
                </div>
            </form>
        </>
    );
}