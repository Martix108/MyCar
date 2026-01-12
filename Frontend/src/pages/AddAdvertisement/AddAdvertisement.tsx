import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Header from "../Header/Header";
import "./AddAdvertisement.css";
import * as React from "react";

interface Brand {
    id: number;
    name: string;
}

interface Model {
    id: number;
    name: string;
}

interface Location {
    id: number;
    city: string;
}

export default function AddAdvertisement() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const userId = searchParams.get("id");

    /* SELECTY */
    const [brands, setBrands] = useState<Brand[]>([]);
    const [models, setModels] = useState<Model[]>([]);
    const [locations, setLocations] = useState<Location[]>([]);

    /* FORM */
    const [form, setForm] = useState({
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
        description: ""
    });

    const [photos, setPhotos] = useState<FileList | null>(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    /* ID użytkownika */
    useEffect(() => {
        if (!userId) {
            navigate("/");
        }
    }, [userId, navigate]);

    /* MARKI + LOKALIZACJE */
    useEffect(() => {
        async function loadInitialData() {
            const [b, l] = await Promise.all([
                fetch("http://localhost/Jancur-Projekt/get_brands.php").then(r => r.json()),
                fetch("http://localhost/Jancur-Projekt/get_locations.php").then(r => r.json())
            ]);

            setBrands(b);
            setLocations(l);
            setLoading(false);
        }

        loadInitialData();
    }, []);

    /* MODELE */
    async function loadModels(brandId: string) {
        if (!brandId) {
            setModels([]);
            return;
        }

        const data = await fetch(
            `http://localhost/Jancur-Projekt/get_models.php?brand_id=${brandId}`
        ).then(res => res.json());

        setModels(data);
    }

    function handleChange(
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) {
        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value
        }));

        if (name === "brand") {
            loadModels(value);
            setForm(prev => ({ ...prev, model: "" }));
        }
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");

        const data = new FormData();

        Object.entries(form).forEach(([key, value]) => {
            data.append(key, value);
        });

        data.append("user_id", userId!);

        if (photos) {
            Array.from(photos).forEach(file => {
                data.append("photos[]", file);
            });
        }

        const res = await fetch(
            "http://localhost/Jancur-Projekt/add_advertisement.php",
            { method: "POST", body: data }
        );

        const result = await res.json();

        if (result.success) {
            navigate(`/userpanel?id=${userId}`);
        } else {
            setError(result.message || "Błąd dodawania ogłoszenia");
        }
    }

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
                            <option value="4x4">4x4</option>
                            <option value="Na przednie koła">Na przednie koła</option>
                            <option value="Na tylnie koła">Na tylnie koła</option>
                        </select>

                        <select name="color" required onChange={handleChange}>
                            <option value="">KOLOR:</option>
                            <option value="Biały">Biały</option>
                            <option value="Czarny">Czarny</option>
                            <option value="Srebrny">Srebrny</option>
                            <option value="Szary">Szary</option>
                            <option value="Czerwony">Czerwony</option>
                            <option value="Niebieski">Niebieski</option>
                            <option value="Granatowy">Granatowy</option>
                            <option value="Zielony">Zielony</option>
                            <option value="Żółty">Żółty</option>
                            <option value="Brązowy">Brązowy</option>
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