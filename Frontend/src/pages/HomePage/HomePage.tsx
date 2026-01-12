import { useState, useEffect } from 'react';
import {Link, useNavigate} from "react-router-dom";
import "./HomePage.css";
import Header from "../Header/Header.tsx";

interface Brand {
    id: number;
    name: string;
}

interface Model {
    id: number;
    name: string;
}

interface AdOfDay {
    id: number;
    brand: string;
    model: string;
    price: number;
    mileage: number;
    year: number;
    photo_url: string;
}

export default function HomePage() {
    const [brands, setBrands] = useState<Brand[]>([]);
    const [models, setModels] = useState<Model[]>([]);
    const [selectedBrand, setSelectedBrand] = useState("");
    const [adOfDay, setAdOfDay] = useState<AdOfDay | null>(null);
    const navigate = useNavigate();


    //Pobieranie Marek
    useEffect(() => {
        fetch("http://localhost/Jancur-Projekt/get_brands.php")
            .then((res) => res.json())
            .then((data) => setBrands(data));
    }, []);


    //Pobieranie Modeli
    useEffect(() => {
        if(!selectedBrand) {
            setModels([]);
            return;
        }

        fetch(`http://localhost/Jancur-Projekt/get_models.php?brand_id=${selectedBrand}`)
            .then((res) => res.json())
            .then((data) => setModels(data));
    }, [selectedBrand]);


    //Pobieranie losowego ogłoszenia
    useEffect(() => {
        fetch("http://localhost/Jancur-Projekt/random_ad.php")
            .then((res) => res.json())
            .then((data) => setAdOfDay(data));
    }, []);

    //Navigator do wyszukiwarki
    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();

        navigate("/wyszukiwarka");
    }


    return (
        <>
            <Header />
            <div className="home-container">
                {/* FORMULARZ */}
                <form className="home-form-section" onSubmit={handleSearch}>
                    <select value={selectedBrand} onChange={(e) => setSelectedBrand(e.target.value)}>
                        <option value="">MARKA POJAZDU:</option>
                        {brands.map((brand) => (
                            <option key={brand.id} value={brand.id}>
                                {brand.name}
                            </option>
                        ))}
                    </select>

                    <select disabled={!selectedBrand}>
                        <option value=''>
                            {selectedBrand ? "WYBIERZ MODEL:" : "WYBIERZ MARKĘ POJAZDU:"}
                        </option>
                        {models.map((model) => (
                            <option key={model.id} value={model.id}>
                                {model.name}
                            </option>
                        ))}
                    </select>

                    <div className="home-form-row">
                        <input type="number" placeholder="CENA OD:" />
                        <input type="number" placeholder="CENA DO:" />
                    </div>

                    <select>
                        <option value="">TYP PALIWA:</option>
                        <option value="Benzyna">Benzyna</option>
                        <option value="Diesel">Diesel</option>
                        <option value="LPG">LPG</option>
                    </select>

                    <div className="home-form-row">
                        <input type="number" placeholder="PRZEBIEG OD:" />
                        <input type="number" placeholder="PRZEBIEG DO:" />
                    </div>

                    <div className="home-form-button">
                        <button type="submit">SZUKAJ</button>
                    </div>
                </form>


                {/*OGŁOSZENIE DNIA*/}
                {adOfDay && (
                    <div className="home-ad-section">
                        <img src={`../../photos/${adOfDay.photo_url}`} alt=""/>
                        <div className="home-ad-label">
                            <Link to={`/ad-page?id=${adOfDay.id}`}>
                                LOSOWE OGŁOSZENIE
                            </Link>
                        </div>
                        <div className="home-ad-description">
                            {adOfDay.brand.toUpperCase()} {adOfDay.model} | {adOfDay.year} | {adOfDay.mileage} km | {adOfDay.price} zł
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}