import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./UserPanel.css";
import Header from "../Header/Header.tsx";

interface UserData {
    id: number;
    email: string;
    name: string;
    phone_number: string;
    is_admin: number;
}

interface Ad {
    id: number;
    title: string;
    price: number;
    photo_url: string;
}

function useQuery() {
    return new URLSearchParams(useLocation().search);
}

export default function UserPanel() {
    const query = useQuery();
    const id = query.get("id");

    // Dane użytkownika
    const [user, setUser] = useState<UserData | null>(null);
    const [userAd, setUserAd] = useState<Ad | null>(null);
    const [likedAd, setLikedAd] = useState<Ad | null>(null);
    const [loading, setLoading] = useState(true);

    // Wczytanie danych użytkownika
    useEffect(() => {
        if (!id) return;

        async function loadData() {
            try {
                //użytkownik
                const u = await fetch(`http://localhost/Jancur-Projekt/get_user.php?id=${id}`).then((res) => res.json());

                //ostatnie ogłoszenie
                const ad = await fetch(`http://localhost/Jancur-Projekt/get_user_ad.php?id=${id}`).then((res) => res.json());

                //ostatnie polubione
                const liked = await fetch(`http://localhost/Jancur-Projekt/get_liked_ad.php?id=${id}`).then((res) => res.json());

                setUser(u || null);
                setUserAd(ad || null);
                setLikedAd(liked || null);
            } catch (error) {
                console.error("Błąd pobierania danych:", error);
            }

            setLoading(false);
        }

        loadData();
    }, [id]);

    if (loading) return <div>ładowanie...</div>;
    if (!user) return <div>Błąd ładowania danych użytkownika.</div>;

    const [firstName, lastName] = user.name.split(" ", 2);


    return (
        <>
            <Header />

            <div className="main-container">
                {/* MOJE DANE */}
                <div className="my-data">
                    <div className="my-data-title">MOJE DANE</div>
                    <div className="my-data-info">IMIĘ: {firstName}</div>
                    <div className="my-data-info">NAZWISKO: {lastName}</div>
                    <div className="my-data-info">HASŁO: *******</div>
                    <div className="my-data-info">EMAIL: {user.email}</div>
                    <div className="my-data-info">NUMER TELEFONU: {user.phone_number}</div>

                    <div className="my-data-change">
                        <Link to={`/change-user-data?id=${user.id}`}>Zmień dane</Link>
                    </div>
                </div>

                {/* MOJE OGŁOSZENIA + POLUBIONE */}
                <div className="my-cars-likes">
                    {/* MOJE OGŁOSZENIA */}
                    <div className="my-cars">
                        <div className="my-data-title">MOJE OGŁOSZENIA</div>

                        {userAd ? (
                            <>
                                <div className="my-cars-photo-info">
                                    <div className="my-cars-photo">
                                        <img src={`../../photos/${userAd.photo_url}`} alt="zdjęcie"/>
                                    </div>

                                    <div>
                                        <div className="my-cars-info-title">{userAd.title}</div>
                                        <div className="my-cars-info-price">{userAd.price.toLocaleString("pl-PL")} zł</div>
                                    </div>
                                </div>

                                <div className="my-data-change">
                                    <Link to={`/user-advertisements?id=${user.id}&is_user_ad=1`}>
                                        Pokaż wszystko
                                    </Link>
                                </div>
                            </>
                        ) : (
                            <div className="no-ads">Brak dodanych ogłoszeń.</div>
                        )}
                    </div>

                    {/* POLUBIONE */}
                    <div className="my-likes">
                        <div className="my-data-title">POLUBIONE OGŁOSZENIA</div>

                        {likedAd ? (
                            <>
                                <div className="my-cars-photo-info">
                                    <div className="my-cars-photo">
                                        <img src={`../../photos/${likedAd.photo_url}`} alt="zdjęcie"/>
                                    </div>

                                    <div>
                                        <div className="my-cars-info-title">{likedAd.title}</div>
                                        <div className="my-cars-info-price">{likedAd.price.toLocaleString("pl-PL")} zł</div>
                                    </div>
                                </div>

                                <div className="my-data-change">
                                    <Link to={`/user-advertisements?id=${user.id}&is_liked_ad=1`}>
                                        Pokaż wszystko
                                    </Link>
                                </div>
                            </>
                        ) : (
                            <div className="no-ads">Brak polubionych ogłoszeń.</div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
