import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import "./UserPanel.css";
import Header from "../Header/Header";
import { useAuth } from "../../hooks/useAuth";
import { photoApi, vehicleApi } from "../../api";
import type { Vehicle } from "../../types";

export default function UserPanel() {
    const { user, isLoading } = useAuth();
    const navigate = useNavigate();

    const [userVehicles, setUserVehicles] = useState<Vehicle[]>([]);
    const [likedVehicles, setLikedVehicles] = useState<Vehicle[]>([]);
    const [loading, setLoading] = useState(true);

    // zabezpieczenie strony
    useEffect(() => {
        if (!isLoading && !user) {
            navigate("/", { replace: true });
        }
    }, [user, isLoading, navigate]);

    // pobranie ogłoszeń użytkownika i polubionych
    useEffect(() => {
        if (!user) return;

        (async () => {
            setLoading(true);
            try {
                const allVehicles = await vehicleApi.getAll();

                // moje ogłoszenia
                const myVehicles = allVehicles
                    .filter((v) => v.userId === user.id)
                    .sort((a, b) => b.id - a.id); // najnowsze u góry
                setUserVehicles(myVehicles);

                // polubione ogłoszenia
                const liked = allVehicles.filter((v) =>
                    v.likes?.some((like) => like.userId === user.id)
                );
                setLikedVehicles(liked);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        })();
    }, [user]);

    if (loading) return <div>Ładowanie...</div>;
    if (!user) return <div>Błąd ładowania danych użytkownika.</div>;

    const [firstName, lastName] = user.name.split(" ", 2);

    const lastAd = userVehicles[0] || null;
    const lastLikedAd = likedVehicles[0] || null;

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
                    <div className="my-data-info">NUMER TELEFONU: {user.phoneNumber}</div>

                    {/*<div className="my-data-change">*/}
                    {/*    <Link to={`/change-user-data?id=${user.id}`}>Zmień dane</Link>*/}
                    {/*</div>*/}
                </div>

                {/* MOJE OGŁOSZENIA + POLUBIONE */}
                <div className="my-cars-likes">
                    {/* MOJE OGŁOSZENIA */}
                    <div className="my-cars">
                        <div className="my-data-title">MOJE OGŁOSZENIA</div>

                        {lastAd ? (
                            <>
                                <div className="my-cars-photo-info">
                                    <div className="my-cars-photo">
                                        <img
                                            src={lastAd.photos?.[0]?.id
                                                ? photoApi.getUrl(lastAd.id, lastAd.photos[0].id)
                                                : "../assets/Logo-strony.png"}
                                            alt={lastAd.title}/>
                                    </div>
                                    <div>
                                        <div className="my-cars-info-title">{lastAd.title}</div>
                                        <div className="my-cars-info-price">
                                            {lastAd.price.toLocaleString("pl-PL")} zł
                                        </div>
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

                        {lastLikedAd ? (
                            <div className="my-cars-photo-info">
                                <div className="my-cars-photo">
                                    {lastLikedAd.photos[0] ? (
                                        <img
                                            src={`../../photos/${lastLikedAd.photos[0].url}`}
                                            alt="zdjęcie"
                                        />
                                    ) : (
                                        <div className="no-photo">Brak zdjęcia</div>
                                    )}
                                </div>
                                <div>
                                    <div className="my-cars-info-title">{lastLikedAd.title}</div>
                                    <div className="my-cars-info-price">
                                        {lastLikedAd.price.toLocaleString("pl-PL")} zł
                                    </div>
                                </div>
                                <div className="my-data-change">
                                    <Link
                                        to={`/user-advertisements?id=${user.id}&is_liked_ad=1`}
                                    >
                                        Pokaż wszystko
                                    </Link>
                                </div>
                            </div>
                        ) : (
                            <div className="no-ads">Brak polubionych ogłoszeń.</div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
