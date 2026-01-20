import { useState, useEffect } from "react";
import {useNavigate} from "react-router-dom";
import { vehicleApi, photoApi, brandApi, modelApi, locationApi } from "../api";
import { useAuth } from "./useAuth";
import type { Brand, Model, Location, Vehicle } from "../types";
import * as React from "react";

export interface AddForm {
    brand: string;
    model: string;
    price: string;
    fuel: Vehicle["fuel"] | "";
    mileage: string;
    gearbox: Vehicle["gearbox"] | "";
    location: string;
    body_type: Vehicle["bodyType"] | "";
    year: string;
    drive_mode: Vehicle["driveMode"] | "";
    color: Vehicle["color"] | "";
    title: string;
    description: string;
}

export function useAddAdvertisementForm() {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [brands, setBrands] = useState<Brand[]>([]);
    const [models, setModels] = useState<Model[]>([]);
    const [locations, setLocations] = useState<Location[]>([]);
    const [form, setForm] = useState<AddForm>({
        brand: "", model: "", price: "", fuel: "", mileage: "", gearbox: "",
        location: "", body_type: "", year: "", drive_mode: "", color: "",
        title: "", description: "",
    });
    const [photos, setPhotos] = useState<FileList | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!user) {
            navigate("/", {replace: true});
        }

        const loadData = async () => {
            try {
                const [brandsData, locationsData] = await Promise.all([
                    brandApi.getAll(), locationApi.getAll()
                ]);
                setBrands(brandsData);
                setLocations(locationsData);
            } catch (err: unknown) {
                console.error(err);
                setError(err instanceof Error ? err.message : "Błąd ładowania danych");
            } finally {
                setLoading(false);
            }
        };
        void loadData();
    }, [navigate, user]);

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

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
        if (name === "brand") {
            void loadModels(value);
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

            navigate(`/user-panel`);
        } catch (err: unknown) {
            console.error(err);
            setError(err instanceof Error ? err.message : "Błąd dodawania ogłoszenia");
        }
    };

    return {
        brands, models, locations, form, photos, loading, error,
        setPhotos, handleChange, handleSubmit
    };
}
