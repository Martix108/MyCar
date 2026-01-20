import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./useAuth";
import { brandApi, modelApi, locationApi } from "../api";
import type { Brand, Model, Location } from "../types";

export function useAdminPanelForm() {
    const { user, isLoading } = useAuth();
    const navigate = useNavigate();

    const [brands, setBrands] = useState<Brand[]>([]);
    const [models] = useState<Model[]>([]);
    const [locations, setLocations] = useState<Location[]>([]);

    const [selectedBrand, setSelectedBrand] = useState("");
    const [brandName, setBrandName] = useState("");
    const [modelName, setModelName] = useState("");
    const [locationName, setLocationName] = useState("");

    useEffect(() => {
        if (!isLoading && (!user || !user.isAdmin)) {
            navigate("/", { replace: true });
        }
    }, [user, isLoading, navigate]);

    useEffect(() => {
        const loadInitialData = async () => {
            try {
                const [brandsData, locationsData] = await Promise.all([
                    brandApi.getAll(),
                    locationApi.getAll(),
                ]);
                setBrands(brandsData);
                setLocations(locationsData);
            } catch (err) {
                console.error(err);
            }
        };
        void loadInitialData();
    }, []);

    const postData = async (action: () => Promise<unknown>, successMsg: string) => {
        try {
            await action();
            alert(successMsg);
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
        if (!locationName) return;
        await postData(() => locationApi.create({ city: locationName }), "Lokalizacja dodana!");
    };

    return {
        brands, models, locations,
        selectedBrand, setSelectedBrand,
        brandName, setBrandName,
        modelName, setModelName,
        locationName, setLocationName,
        addBrand, addModel, addLocation
    };
}
