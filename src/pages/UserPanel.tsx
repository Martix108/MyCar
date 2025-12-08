import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "./UserPanel.css";
import Header from "./Header.tsx";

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

export default function UserPanel() {
    const { id } = useParams<{ id: string }>();

    // Dane użytkownika
    const [user, setUser] = useState<UserData | null>(null);
    const [userAd, setUserAd] = useState<Ad | null>(null);
    const [likedAd, setLikedAd] = useState<Ad | null>(null);

    // Wczytanie danych użytkownika
    useEffect(() => {
        setUser({
            id: Number(id),
            email: "jan.kowalski@example.com",
            name: "Jan Kowalski",
            phone_number: "123456789",
            is_admin: 1
        });

        setUserAd({
            id: 5,
            title: "Audi A4 B8",
            price: 34500,
            photo_url: "default.jpg"
        });

        setLikedAd({
            id: 12,
            title: "Volkswagen Golf 7",
            price: 52000,
            photo_url: "default2.jpg"
        });
    }, [id]);

    if (!user) {
        return <div>Ładowanie...</div>;
    }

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
                        <a href="/edit-data">Zmień dane</a>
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
                                    <a href={`/user-ads/${user.id}`}>Pokaż wszystko</a>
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
                                        <img src={`/Zdjecia-Ogloszenia/${likedAd.photo_url}`} alt="zdjęcie"/>
                                    </div>

                                    <div>
                                        <div className="my-cars-info-title">{likedAd.title}</div>
                                        <div className="my-cars-info-price">{likedAd.price.toLocaleString("pl-PL")} zł</div>
                                    </div>
                                </div>

                                <div className="my-data-change">
                                    <a href={`/user-liked/${user.id}`}>Pokaż wszystko</a>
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
