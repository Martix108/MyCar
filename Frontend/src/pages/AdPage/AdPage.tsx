import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import Header from "../Header/Header";
import "./AdPage.css";
import { vehicleApi, photoApi } from "../../api";
import type { Vehicle, Photo } from "../../types";
import { Carousel } from '@mantine/carousel';
import { Image } from '@mantine/core';
import classes from './AdPageCarousel.module.css'

export default function AdPage() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const adId = searchParams.get("id");

    const [adData, setAdData] = useState<Vehicle | null>(null);
    const [photoUrls, setPhotoUrls] = useState<string[]>([]);
    const [error, setError] = useState<string>("");

    useEffect(() => {
        if (!adId) {
            navigate("/");
            return;
        }

        async function fetchAdAndPhotos() {
            try {
                //Pobierz dane ogłoszenia
                const ad: Vehicle = await vehicleApi.getById(Number(adId));
                setAdData(ad);

                // Pobierz listę zdjęć w JSON
                const photos: Photo[] = await photoApi.getAll(ad.id);

                // Pobierz każdy plik jako Blob i utwórz ObjectURL
                const urls = await Promise.all(
                    photos.map(async (photo) => {
                        const response = await fetch(photoApi.getUrl(ad.id, photo.id));
                        const blob = await response.blob();
                        return URL.createObjectURL(blob);
                    })
                );

                setPhotoUrls(urls);
            } catch (err) {
                console.error(err);
                setError("Błąd pobierania ogłoszenia lub zdjęć");
            }
        }

        fetchAdAndPhotos();
    }, [adId, navigate]);

    if (error) return <div>{error}</div>;
    if (!adData) return <div>Ładowanie...</div>;

    const ad = adData;

    return (
        <>
            <Header />

            <div className="main-container-ad-page">
                {/* Zdjęcia */}
                <div className="photo-info">
                    <div className="photos">
                        <div className="ad-slider">
                            <Carousel
                                withIndicators
                                withControls
                                height={500}
                                draggable
                                slideGap="md"
                                controlSize={60}
                                controlsOffset="xs"
                                classNames={classes}
                            >
                                {photoUrls.map((src, i) => (
                                    <Carousel.Slide key={i}>
                                        <Image
                                            src={src}
                                            alt={`Zdjęcie ${i + 1}`}
                                            height={500}
                                            radius="md"
                                        />
                                    </Carousel.Slide>
                                ))}
                            </Carousel>
                        </div>
                    </div>

                    {/* Opis */}
                    <div className="info">{ad.description}</div>
                </div>

                {/* Informacje o pojeździe */}
                <div className="car-info-ad-page">
                    <div className="car-info-title">{ad.title}</div>
                    <div className="car-info-price">
                        {ad.price.toLocaleString("pl-PL")} zł
                    </div>

                    <div className="car-info-details">
                        <b>Marka:</b> {ad.brand.name} <br />
                        <b>Model:</b> {ad.model.name} <br />
                        <b>Przebieg:</b> {ad.mileage.toLocaleString("pl-PL")} km <br />
                        <b>Rok produkcji:</b> {ad.year} <br />
                        <b>Paliwo:</b> {ad.fuel} <br />
                        <b>Skrzynia biegów:</b> {ad.gearbox} <br />
                        <b>Typ nadwozia:</b> {ad.bodyType} <br />
                        <b>Napęd:</b> {ad.driveMode} <br />
                        <b>Kolor:</b> {ad.color} <br />
                    </div>

                    {/* Sprzedawca + mapa */}
                    <div className="car-info-seller-map">
                        <div className="car-info-seller">
                            {ad.user.name} | {ad.location.city} <br />
                        </div>
                        <div className="car-info-map">
                            <iframe
                                width="100%"
                                height="100%"
                                src={`https://www.google.com/maps?q=${encodeURIComponent(
                                    ad.location.city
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
