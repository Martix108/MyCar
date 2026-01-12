import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "../Header/Header";
import "./UserAdvertisements.css";

interface Vehicle {
    id: number;
    title: string;
    price: number;
    mileage: number;
    fuel: string;
    gearbox: string;
    year: number;
    user_name: string;
    location: string;
    photo_url: string | null;
}

export default function UserAdvertisements() {
    const [searchParams] = useSearchParams();
    const userId = searchParams.get("id");
    const isUserAd = searchParams.get("is_user_ad") === "1";
    const isLikedAd = searchParams.get("is_liked_ad") === "1";

    const [ads, setAds] = useState<Vehicle[]>([]);

    useEffect(() => {
        if (!userId) return;

        const params = new URLSearchParams({
            user_id: userId,
            ...(isLikedAd ? { is_liked_ad: "1" } : {})
        });

        fetch(`http://localhost/Jancur-Projekt/get_user_ads.php?${params}`)
            .then(res => res.json())
            .then(data => setAds(data));
    }, [userId, isLikedAd]);

    const deleteAd = async (id: number) => {
        if (!window.confirm("Czy na pewno usunąć ogłoszenie?")) return;

        await fetch("http://localhost/Jancur-Projekt/delete_vehicle.php", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: `user_id=${userId}&vehicle_id=${id}`
        });

        setAds(prev => prev.filter(a => a.id !== id));
    };

    const deleteLike = async (id: number) => {
        if (!window.confirm("Usunąć z polubionych?")) return;

        await fetch("http://localhost/Jancur-Projekt/delete_like.php", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: `user_id=${userId}&vehicle_id=${id}`
        });

        setAds(prev => prev.filter(a => a.id !== id));
    };

    return (
        <>
            <Header />

            <section className="results">
                {ads.map(ad => (
                    <div className="card" key={ad.id}>
                        <div>
                            <img src={ad.photo_url ? `../../photos/${ad.photo_url}` : "/logo.png"} alt={ad.title}/>
                        </div>

                        <div className="car-details">
                            <div className="car-title">
                                <a href={`/ad/${ad.id}?${isUserAd ? "is_user_ad=1" : ""}`}>
                                    {ad.title}
                                </a>
                            </div>

                            <div className="car-info">
                                {ad.mileage.toLocaleString("pl-PL")} km | {ad.fuel} | {ad.gearbox} | {ad.year}
                            </div>

                            <div className="car-location">
                                {isUserAd && (
                                    <button className="delete-button" onClick={() => deleteAd(ad.id)}>
                                        Usuń ogłoszenie
                                    </button>
                                )}

                                {isLikedAd && (
                                    <button className="delete-button" onClick={() => deleteLike(ad.id)}>
                                        Usuń z polubionych
                                    </button>
                                )}

                                {!isUserAd && !isLikedAd && (
                                    <>
                                        {ad.user_name} | {ad.location}
                                    </>
                                )}
                            </div>
                        </div>

                        <div className="price">
                            {ad.price.toLocaleString("pl-PL")} zł
                        </div>
                    </div>
                ))}
            </section>
        </>
    );
}
