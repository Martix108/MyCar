import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import Header from "../Header/Header";
import 'swiper/swiper-bundle.css';
import "./AdPage.css";

interface Ad {
    id: number;
    title: string;
    description: string;
    price: number;
    mileage: number;
    year: number;
    fuel: string;
    gearbox: string;
    body_type: string;
    drive_mode: string;
    color: string;
    brand_name: string;
    model_name: string;
    user_name: string;
    phone_number: string;
    location: string;
}

interface ApiResponse {
    ad: Ad;
    photos: string[];
}

export default function AdPage() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const adId = searchParams.get("id");

    const [data, setData] = useState<ApiResponse | null>(null);
    const [error, setError] = useState<string>("");

    useEffect(() => {
        if (!adId) {
            navigate("/");
            return;
        }

        fetch(`http://localhost/Jancur-Projekt/get_ad.php?id=${adId}`)
            .then((res) => res.json())
            .then((json) => {
                if (json.error) setError(json.error);
                else setData(json);
            })
            .catch(() => setError("Błąd pobierania ogłoszenia"));
    }, [adId, navigate]);

    if (error) return <div>{error}</div>;
    if (!data) return <div>Ładowanie...</div>;

    const { ad, photos } = data;

    return (
        <>
            <Header />

            <div className="main-container-ad-page">
                {/* Zdjęcia */}
                <div className="photo-info">
                    <div className="photos">
                        <div className="ad-slider">
                            <Swiper
                                modules={[Navigation, Pagination]}
                                navigation
                                pagination={{ clickable: true }}
                                spaceBetween={10}
                                slidesPerView={1}
                            >
                                {photos.map((photo, i) => (
                                    <SwiperSlide key={i}>
                                        <img
                                            src={`../../photos/${photo}`}
                                            alt={`Zdjęcie ${i + 1}`}
                                            className="ad-slide-image"
                                        />
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    </div>

                    {/* Opis */}
                    <div className="info">
                        {ad.description}
                    </div>
                </div>

                {/* Informacje o pojeździe */}
                <div className="car-info-ad-page">
                    <div className="car-info-title">{ad.title}</div>
                    <div className="car-info-price">
                        {ad.price.toLocaleString("pl-PL")} zł
                    </div>

                    <div className="car-info-details">
                        <b>Marka:</b> {ad.brand_name} <br />
                        <b>Model:</b> {ad.model_name} <br />
                        <b>Przebieg:</b> {ad.mileage.toLocaleString("pl-PL")} km <br />
                        <b>Rok produkcji:</b> {ad.year} <br />
                        <b>Paliwo:</b> {ad.fuel} <br />
                        <b>Skrzynia biegów:</b> {ad.gearbox} <br />
                        <b>Typ nadwozia:</b> {ad.body_type} <br />
                        <b>Napęd:</b> {ad.drive_mode} <br />
                        <b>Kolor:</b> {ad.color} <br />
                    </div>

                    {/* Sprzedawca + mapa */}
                    <div className="car-info-seller-map">
                        <div className="car-info-seller">
                            {ad.user_name} | {ad.location} <br />
                            {ad.phone_number}
                        </div>
                        <div className="car-info-map">
                            <iframe
                                width="100%"
                                height="100%"
                                src={`https://www.google.com/maps?q=${encodeURIComponent(
                                    ad.location
                                )}&output=embed`}
                                style={{ border: 0, overflow: "hidden" }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
