import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../Header/Header";
import "./AdminPanel.css";
import { useBrands } from "../../hooks/useBrands.ts";
import { useAuth } from "../../hooks/useAuth.ts";
import { brandApi, modelApi, locationApi } from "../../api";

export default function AdminPanel() {
    const { user, isLoading } = useAuth();
    const navigate = useNavigate();

    const brands = useBrands();
    const [selectedBrand, setSelectedBrand] = useState("");

    const [brandName, setBrandName] = useState("");
    const [modelName, setModelName] = useState("");
    const [location, setLocation] = useState("");

    useEffect(() => {
        if (!isLoading) {
            if (!user || !user.isAdmin) {
                // niezalogowany lub brak uprawnień
                navigate("/", { replace: true });
            }
        }
    }, [user, isLoading, navigate]);

    const postData = async (action: () => Promise<unknown>, successMsg: string) => {
        try {
            await action();
            alert(successMsg);
            // odświeżenie danych
            window.location.reload();
        } catch (err: any) {
            console.error(err);
            alert(err?.response?.data?.message || "Wystąpił błąd");
        }
    };

    const addBrand = async () => {
        if (!brandName) return;
        await postData(() => brandApi.create({ name: brandName }), "Marka dodana!");
    };

    const addModel = async () => {
        if (!selectedBrand || !modelName) return;
        await postData(
            () => modelApi.create({ brandId: Number(selectedBrand), name: modelName }),
            "Model dodany!"
        );
    };

    const addLocation = async () => {
        if (!location) return;
        await postData(
            () => locationApi.create({ city: location }),
            "Lokalizacja dodana!"
        );
    };

    return (
        <>
            <Header />

            <div className="main-container-admin">
                {/* Dodawanie marki */}
                <div className="text-title">DODAJ MARKĘ:</div>
                <form
                    className="form-single"
                    onSubmit={(e) => {
                        e.preventDefault();
                        void addBrand();
                    }}
                >
                    <input
                        type="text"
                        placeholder="MARKA"
                        className="main-container-input-single"
                        value={brandName}
                        onChange={(e) => setBrandName(e.target.value)}
                        required
                    />
                    <div className="form-button-admin">
                        <button type="submit" className="form-button-green">
                            DODAJ
                        </button>
                    </div>
                </form>

                {/* Dodawanie modelu */}
                <div className="text-title">DODAJ MODEL:</div>
                <form
                    className="form-double"
                    onSubmit={(e) => {
                        e.preventDefault();
                        void addModel();
                    }}
                >
                    <div className="form-double-input">
                        <select
                            value={selectedBrand}
                            onChange={(e) => setSelectedBrand(e.target.value)}
                            className="main-container-input-double"
                            required
                        >
                            <option value="">WYBIERZ MARKĘ</option>
                            {brands.map((b) => (
                                <option key={b.id} value={b.id}>
                                    {b.name}
                                </option>
                            ))}
                        </select>

                        <input
                            type="text"
                            placeholder="MODEL"
                            className="main-container-input-double"
                            value={modelName}
                            onChange={(e) => setModelName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-button-admin">
                        <button type="submit" className="form-button-green">
                            DODAJ
                        </button>
                    </div>
                </form>

                {/* Dodawanie lokalizacji */}
                <div className="text-title">DODAJ LOKALIZACJĘ:</div>
                <form
                    className="form-single"
                    onSubmit={(e) => {
                        e.preventDefault();
                        void addLocation();
                    }}
                >
                    <input
                        type="text"
                        placeholder="LOKALIZACJA"
                        className="main-container-input-single"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        required
                    />
                    <div className="form-button-admin">
                        <button type="submit" className="form-button-green">
                            DODAJ
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}
