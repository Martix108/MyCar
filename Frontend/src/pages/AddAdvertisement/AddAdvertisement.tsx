import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../Header/Header";
import { useAuth } from "../../hooks/useAuth";
import { vehicleApi, photoApi, brandApi, modelApi, locationApi } from "../../api";
import type { Brand, Model, Location, Vehicle } from "../../types";
import "./AddAdvertisement.css";
import * as React from "react";

interface AddForm {
    brand: string;       // id marki jako string
    model: string;       // id modelu jako string
    price: string;
    fuel: Vehicle["fuel"] | "";         // 'Benzyna' | 'Diesel' | 'LPG'
    mileage: string;
    gearbox: Vehicle["gearbox"] | "";   // 'Automatyczna' | 'Manualna'
    location: string;    // id lokalizacji jako string
    body_type: Vehicle["bodyType"] | "";
    year: string;
    drive_mode: Vehicle["driveMode"] | "";
    color: Vehicle["color"] | "";
    title: string;
    description: string;
}

export default function AddAdvertisement() {
    const { user, isLoading } = useAuth();
    const navigate = useNavigate();

    const [brands, setBrands] = useState<Brand[]>([]);
    const [models, setModels] = useState<Model[]>([]);
    const [locations, setLocations] = useState<Location[]>([]);
    const [form, setForm] = useState<AddForm>({
        brand: "",
        model: "",
        price: "",
        fuel: "",
        mileage: "",
        gearbox: "",
        location: "",
        body_type: "",
        year: "",
        drive_mode: "",
        color: "",
        title: "",
        description: "",
    });
    const [photos, setPhotos] = useState<FileList | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Ochrona strony: tylko zalogowani
    useEffect(() => {
        if (!isLoading && !user) {
            navigate("/", { replace: true });
        }
    }, [user, isLoading, navigate]);

    // Ładowanie marek i lokalizacji z API
    useEffect(() => {
        const loadInitialData = async () => {
            try {
                const [brandsData, locationsData] = await Promise.all([
                    brandApi.getAll(),
                    locationApi.getAll(),
                ]);
                setBrands(brandsData);
                setLocations(locationsData);
            } catch (err: unknown) {
                console.error(err);
                setError(
                    err instanceof Error
                        ? err.message
                        : "Błąd pobierania danych początkowych"
                );
            } finally {
                setLoading(false); // ✅ ZAWSZE się wykona
            }
        };

        void loadInitialData();
    }, []);

    // Ładowanie modeli po zmianie marki
    const loadModels = async (brandId: string) => {
        if (!brandId) {
            setModels([]);
            return;
        }
        try {
            const data = await modelApi.getByBrand(Number(brandId));
            setModels(data);
        } catch (err: unknown) {
            console.error(err);
            setError(err instanceof Error ? err.message : "Błąd pobierania modeli");
        }
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        setForm(prev => ({ ...prev, [name]: value }));

        if (name === "brand") {
            void loadModels(value); // <- ignorujemy Promise
            setForm(prev => ({ ...prev, model: "" }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (!user) {
            setError("Musisz być zalogowany");
            return;
        }

        try {
            const newVehicle = await vehicleApi.create({
                brandId: Number(form.brand),
                modelId: Number(form.model),
                price: Number(form.price),
                fuel: form.fuel as Vehicle["fuel"],
                mileage: Number(form.mileage),
                gearbox: form.gearbox as Vehicle["gearbox"],
                locationId: Number(form.location),
                bodyType: form.body_type as Vehicle["bodyType"],
                year: Number(form.year),
                driveMode: form.drive_mode as Vehicle["driveMode"],
                color: form.color as Vehicle["color"],
                title: form.title,
                description: form.description,
                userId: user.id,
            });

            if (photos?.length) {
                await photoApi.upload(newVehicle.id, Array.from(photos));
            }

            navigate(`/userpanel`);
        } catch (err: unknown) {
            console.error(err);
            setError(err instanceof Error ? err.message : "Błąd dodawania ogłoszenia");
        }
    };

    if (loading) return <div>Ładowanie...</div>;

    return (
        <>
            <Header />
            <form className="main-container-add-advertisement" onSubmit={handleSubmit}>
                <div className="main-container-rows">
                    {/* LEWA KOLUMNA */}
                    <div className="ad-data-left">
                        <select name="brand" value={form.brand} onChange={handleChange} required>
                            <option value="">MARKA POJAZDU:</option>
                            {brands.map(b => (
                                <option key={b.id} value={b.id}>{b.name}</option>
                            ))}
                        </select>

                        <select
                            name="model"
                            value={form.model}
                            onChange={handleChange}
                            required
                            disabled={!models.length}
                        >
                            <option value="">MODEL:</option>
                            {models.map(m => (
                                <option key={m.id} value={m.id}>{m.name}</option>
                            ))}
                        </select>

                        <input type="number" name="price" placeholder="CENA:" required onChange={handleChange} />

                        <select name="fuel" required onChange={handleChange}>
                            <option value="">TYP PALIWA:</option>
                            <option value="Benzyna">Benzyna</option>
                            <option value="Diesel">Diesel</option>
                            <option value="LPG">LPG</option>
                        </select>

                        <input type="number" name="mileage" placeholder="PRZEBIEG:" required onChange={handleChange} />

                        <select name="gearbox" required onChange={handleChange}>
                            <option value="">SKRZYNIA BIEGÓW:</option>
                            <option value="Automatyczna">Automatyczna</option>
                            <option value="Manualna">Manualna</option>
                        </select>
                    </div>

                    {/* PRAWA KOLUMNA */}
                    <div className="ad-data-right">
                        <select name="location" required onChange={handleChange}>
                            <option value="">LOKALIZACJA:</option>
                            {locations.map(l => (
                                <option key={l.id} value={l.id}>{l.city}</option>
                            ))}
                        </select>

                        <select name="body_type" required onChange={handleChange}>
                            <option value="">TYP NADWOZIA:</option>
                            <option value="Coupe">Coupe</option>
                            <option value="Kombi">Kombi</option>
                            <option value="Kompakt">Kompakt</option>
                            <option value="Sedan">Sedan</option>
                            <option value="SUV">SUV</option>
                        </select>

                        <input type="number" name="year" placeholder="ROK PRODUKCJI:" required onChange={handleChange} />

                        <select name="drive_mode" required onChange={handleChange}>
                            <option value="">NAPĘD:</option>
                            <option value="Cztery_na_cztery">4x4</option>
                            <option value="Na_przednie_kola">Na przednie koła</option>
                            <option value="Na_tylnie_kola">Na tylnie koła</option>
                        </select>

                        <select name="color" required onChange={handleChange}>
                            <option value="">KOLOR:</option>
                            <option value="Bialy">Biały</option>
                            <option value="Czarny">Czarny</option>
                            <option value="Srebrny">Srebrny</option>
                            <option value="Szary">Szary</option>
                            <option value="Czerwony">Czerwony</option>
                            <option value="Niebieski">Niebieski</option>
                            <option value="Granatowy">Granatowy</option>
                            <option value="Zielony">Zielony</option>
                            <option value="Zolty">Żółty</option>
                            <option value="Brazowy">Brązowy</option>
                        </select>

                        <input type="file" multiple accept="image/*" required onChange={e => setPhotos(e.target.files)} />
                    </div>
                </div>

                <input
                    type="text"
                    name="title"
                    className="main-container-title"
                    placeholder="TYTUŁ OGŁOSZENIA:"
                    required
                    onChange={handleChange}
                />

                <textarea
                    name="description"
                    className="my-data-right-title"
                    placeholder="OPIS OGŁOSZENIA:"
                    required
                    onChange={handleChange}
                />

                {error && <div className="login-error">{error}</div>}

                <div className="form-button">
                    <button type="reset" className="form-button-red">WYCZYŚĆ DANE</button>
                    <button type="submit" className="form-button-green">DODAJ OGŁOSZENIE</button>
                </div>
            </form>
        </>
    );
}
