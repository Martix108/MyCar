import { useEffect, useState } from "react";
import Header from "../Header/Header";
import "./AdminPanel.css";

interface Brand {
    id: number;
    name: string;
}

interface User {
    id: number;
    email: string;
}

interface ApiResponse {
    success: boolean;
    message: string;
}

export default function AdminPanel() {
    const [brands, setBrands] = useState<Brand[]>([]);
    const [users, setUsers] = useState<User[]>([]);

    const [brandName, setBrandName] = useState("");
    const [modelName, setModelName] = useState("");
    const [selectedBrand, setSelectedBrand] = useState("");
    const [location, setLocation] = useState("");
    const [adminUser, setAdminUser] = useState("");

    // pobranie marek i userów
    useEffect(() => {
        fetch("http://localhost/Jancur-Projekt/admin/get_admin_data.php")
            .then(res => res.json())
            .then(data => {
                setBrands(data.brands);
                setUsers(data.users);
            });
    }, []);

    const postData = async <T extends object>(
        url: string,
        body: T
    ): Promise<boolean> => {
        const res = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify(body),
        });

        const data: ApiResponse = await res.json();
        alert(data.message);
        return data.success;
    };

    const addBrand = async () => {
        if (!brandName) return;
        const ok = await postData(
            "http://localhost/Jancur-Projekt/admin/add_brand.php",
            { brand: brandName }
        );
        if (ok) window.location.reload();
    };

    const addModel = async () => {
        if (!selectedBrand || !modelName) return;
        const ok = await postData(
            "http://localhost/Jancur-Projekt/admin/add_model.php",
            { brand_id: selectedBrand, model: modelName }
        );
        if (ok) window.location.reload();
    };

    const addLocation = async () => {
        if (!location) return;
        const ok = await postData(
            "http://localhost/Jancur-Projekt/admin/add_location.php",
            { location }
        );
        if (ok) window.location.reload();
    };

    const makeAdmin = async () => {
        if (!adminUser) return;
        const ok = await postData(
            "http://localhost/Jancur-Projekt/admin/make_admin.php",
            { user_id: adminUser }
        );
        if (ok) window.location.reload();
    };

    return (
        <>
            <Header />

            <div className="main-container-admin">
                {/* DODAJ MARKĘ */}
                <div className="text-title">DODAJ MARKĘ:</div>
                <form
                    className="form-single"
                    onSubmit={e => {
                        e.preventDefault();
                        addBrand();
                    }}
                >
                    <input
                        type="text"
                        name="brand"
                        className="main-container-input-single"
                        placeholder="MARKA:"
                        value={brandName}
                        onChange={e => setBrandName(e.target.value)}
                        required
                    />
                    <div className="form-button-admin">
                        <button type="submit" className="form-button-green">
                            DODAJ
                        </button>
                    </div>
                </form>

                {/* DODAJ MODEL */}
                <div className="text-title">DODAJ MODEL:</div>
                <form
                    className="form-double"
                    onSubmit={e => {
                        e.preventDefault();
                        addModel();
                    }}
                >
                    <div className="form-double-input">
                        <select
                            name="brand"
                            className="main-container-input-double"
                            value={selectedBrand}
                            onChange={e => setSelectedBrand(e.target.value)}
                            required
                        >
                            <option value="">MARKA POJAZDU:</option>
                            {brands.map(b => (
                                <option key={b.id} value={b.id}>
                                    {b.name}
                                </option>
                            ))}
                        </select>

                        <input
                            type="text"
                            name="model"
                            className="main-container-input-double"
                            placeholder="MODEL:"
                            value={modelName}
                            onChange={e => setModelName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-button-admin">
                        <button type="submit" className="form-button-green">
                            DODAJ
                        </button>
                    </div>
                </form>

                {/* DODAJ LOKALIZACJĘ */}
                <div className="text-title">DODAJ LOKALIZACJĘ:</div>
                <form
                    className="form-single"
                    onSubmit={e => {
                        e.preventDefault();
                        addLocation();
                    }}
                >
                    <input
                        type="text"
                        name="location"
                        className="main-container-input-single"
                        placeholder="LOKALIZACJA:"
                        value={location}
                        onChange={e => setLocation(e.target.value)}
                        required
                    />
                    <div className="form-button-admin">
                        <button type="submit" className="form-button-green">
                            DODAJ
                        </button>
                    </div>
                </form>

                {/* NADAJ UPRAWNIENIA */}
                <div className="text-title">NADAJ UPRAWNIENIA:</div>
                <form
                    className="form-single"
                    onSubmit={e => {
                        e.preventDefault();
                        makeAdmin();
                    }}
                >
                    <select
                        name="make_admin"
                        className="main-container-input-single"
                        value={adminUser}
                        onChange={e => setAdminUser(e.target.value)}
                        required
                    >
                        <option value="">WYBIERZ OSOBĘ:</option>
                        {users.map(u => (
                            <option key={u.id} value={u.id}>
                                {u.email}
                            </option>
                        ))}
                    </select>
                    <div className="form-button-admin">
                        <button type="submit" className="form-button-green">
                            NADAJ
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}
