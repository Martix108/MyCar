import {useEffect, useState} from "react";
import {Link, useSearchParams} from 'react-router-dom';
import "./SearchPage.css";
import Header from "../Header/Header.tsx";
import {brandApi, modelApi, locationApi, vehicleApi, photoApi} from "../../api";
import type { Brand, Model, Location, Vehicle } from "../../types";


export default function SearchPage() {
    const [brands, setBrands] = useState<Brand[]>([]);
    const [models, setModels] = useState<Model[]>([]);
    const [locations, setLocations] = useState<Location[]>([]);
    const [results, setResults] = useState<Vehicle[]>([]);
    const [searchParams, setSearchParams] = useSearchParams();

    const brand = searchParams.get("brand") || "";


    const updateParam = (key: string, value: string) => {
        const newParams = new URLSearchParams(searchParams);
        if (value) newParams.set(key, value);
        else newParams.delete(key);
        setSearchParams(newParams);
    }

    const clearFilters = () => {
        setSearchParams(new URLSearchParams()); // czyści wszystkie parametry
    };

    const getParam = (key: string) => searchParams.get(key) || "";

    //Pobieranie Marek
    useEffect(() => {
        brandApi.getAll().then(setBrands).catch(console.error);
    }, []);

    //Pobieranie Modeli
    useEffect(() => {
        if (!brand) return setModels([]);
        modelApi.getByBrand(Number(brand)).then(setModels).catch(console.error);
    }, [brand]);


    //Pobieranie Lokalizacji
    useEffect(() => {
        locationApi.getAll().then(setLocations).catch(console.error);
    }, []);


    //Wyniki wyszukiwania
    useEffect(() => {
        const query = new URLSearchParams(searchParams).toString();
        if (!query) {
            vehicleApi.getAll().then(setResults).catch(console.error);
        } else {
            vehicleApi.search(query).then(setResults).catch(console.error);
        }
    }, [searchParams]);



    return (
        <>
            <Header />

            {/*FORMULARZ*/}
            <form className="form-section" onSubmit={(e) => e.preventDefault()}>
                {/*MARKA*/}
                <select value={getParam("brand")} onChange={(e) => updateParam("brand", e.target.value)}>
                    <option value="">MARKA POJAZDU:</option>
                    {brands.map(b => (
                        <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                </select>

                {/*MODEL*/}
                <select value={getParam("model")} disabled={!brand} onChange={(e) => updateParam("model", e.target.value)}>
                    {!brand && <option value="">WYBIERZ MARKĘ:</option>}
                    {brand && <option value="">WYBIERZ MODEL:</option>}
                    {models.map(m => (
                        <option key={m.id} value={m.id}>{m.name}</option>
                    ))}
                </select>

                {/*CENA*/}
                <input type="number" placeholder="CENA OD:" value={getParam("price_min")} onChange={(e) => updateParam("price_min", e.target.value)} />
                <input type="number" placeholder="CENA DO:" value={getParam("price_max")} onChange={(e) => updateParam("price_max", e.target.value)} />

                {/*PALIWO*/}
                <select value={getParam("fuel")} onChange={(e) => updateParam("fuel", e.target.value)}>
                    <option value="">TYP PALIWA:</option>
                    <option value="Benzyna">Benzyna</option>
                    <option value="Diesel">Diesel</option>
                    <option value="LPG">LPG</option>
                </select>

                {/*PRZEBIEG*/}
                <input type="number" placeholder="PRZEBIEG OD:" value={getParam("mileage_min")} onChange={(e) => updateParam("mileage_min", e.target.value)} />
                <input type="number" placeholder="PRZEBIEG DO:" value={getParam("mileage_max")} onChange={(e) => updateParam("mileage_max", e.target.value)} />

                {/*SKRZYNIA BIEGÓW*/}
                <select value={getParam("gearbox")} onChange={(e) => updateParam("gearbox", e.target.value)}>
                    <option value="">SKRZYNIA BIEGÓW:</option>
                    <option value="Automatyczna">Automatyczna</option>
                    <option value="Manualna">Manualna</option>
                </select>

                {/*LOKALIZACJA*/}
                <select value={getParam("location")} onChange={(e) => updateParam("location", e.target.value)}>
                    <option value="">LOKALIZACJA:</option>
                    {locations.map(loc => (
                        <option key={loc.id} value={loc.id}>{loc.city}</option>
                    ))}
                </select>

                {/*TYP NADWOZIA*/}
                <select value={getParam("body_type")} onChange={(e) => updateParam("body_type", e.target.value)}>
                    <option value="">TYP NADWOZIA:</option>
                    <option value="Coupe">Coupe</option>
                    <option value="Kombi">Kombi</option>
                    <option value="Kompakt">Kompakt</option>
                    <option value="Sedan">Sedan</option>
                    <option value="SUV">SUV</option>
                </select>

                {/*ROK PRODUKCJI*/}
                <input type="number" placeholder="ROK PRODUKCJI OD:" value={getParam("year_min")} onChange={(e) => updateParam("year_min", e.target.value)} />
                <input type="number" placeholder="ROK PRODUKCJI DO:" value={getParam("year_max")} onChange={(e) => updateParam("year_max", e.target.value)} />

                {/*NAPĘD*/}
                <select value={getParam("drive_mode")} onChange={(e) => updateParam("drive_mode", e.target.value)}>
                    <option value="">NAPĘD:</option>
                    <option value="4x4">4x4</option>
                    <option value="Na przednie koła">Na przednie koła</option>
                    <option value="Na tylnie koła">Na tylne koła</option>
                </select>

                {/*KOLOR*/}
                <select value={getParam("color")} onChange={(e) => updateParam("color", e.target.value)}>
                    <option value="">KOLOR:</option>
                    <option value="Biały">Biały</option>
                    <option value="Czarny">Czarny</option>
                    <option value="Srebrny">Srebrny</option>
                    <option value="Szary">Szary</option>
                    <option value="Czerwony">Czerwony</option>
                    <option value="Niebieski">Niebieski</option>
                    <option value="Granatowy">Granatowy</option>
                    <option value="Zielony">Zielony</option>
                    <option value="Zółty">Żółty</option>
                    <option value="Brązowy">Brązowy</option>
                </select>

                <div className="form-button">
                    <button type="button" onClick={clearFilters}>WYCZYŚĆ</button>
                </div>
            </form>


            {/*WYNIKI*/}
            <section className="results">
                {results.map(car => (
                    <div className="card" key={car.id}>
                        <div>
                            <img
                                src={
                                    car.photos?.[0]?.id
                                        ? photoApi.getUrl(car.id, car.photos[0].id)
                                        : "../assets/Logo-strony.png"
                                }
                                alt={car.title}
                            />
                        </div>
                        <div className="car-details">
                            <div className="car-title">
                                <Link to={`/ad-page?id=${car.id}`} className="car-title">
                                    {car.title}
                                </Link>
                            </div>
                            <div className="car-info">
                                {car.mileage?.toLocaleString("pl-PL") || '-'} km | {car.fuel || '-'} | {car.gearbox || '-'} | {car.year || '-'}
                            </div>
                            <div className="car-location">
                                {car.user?.name || '-'} | {car.location?.city || '-'}
                            </div>
                        </div>
                        <div className="price">
                            {car.price?.toLocaleString("pl-PL") || '-'} zł
                        </div>
                    </div>
                ))}
            </section>
        </>
    );
}