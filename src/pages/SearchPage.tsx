import {useEffect, useState} from "react";
import {useSearchParams} from 'react-router-dom';
import "./SearchPage.css";
import Header from "./Header.tsx";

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

interface Vehicle {
    id: number;
    title: string;
    price: number;
    mileage: number;
    fuel: string;
    gearbox: string;
    year: number;
    user_name: string;
    location: string;
    photo_url: string;
}

export default function SearchPage() {
    const [brands, setBrands] = useState<Brand[]>([]);
    const [models, setModels] = useState<Model[]>([]);
    const [locations, setLocations] = useState<Location[]>([]);
    const [results, setResults] = useState<Vehicle[]>([]);
    const [searchParams] = useSearchParams();

    const brand = searchParams.get("brand") || "";
    const model = searchParams.get("model") || "";


    //Pobieranie Marek
    useEffect(() => {
        fetch("http://localhost/Jancur-Projekt/get_brands.php")
            .then((res) => res.json())
            .then((data) => setBrands(data));
    }, []);


    //Pobieranie Modeli
    useEffect(() => {
        if(!brand) {
            setModels([]);
            return;
        }

        fetch(`http://localhost/Jancur-Projekt/get_models.php?brand_id=${brand}`)
            .then((res) => res.json())
            .then((data) => setModels(data));
    }, [brand]);


    //Pobieranie Lokalizacji
    useEffect(() => {
        fetch("http://localhost/Jancur-Projekt/get_locations.php")
            .then(res => res.json())
            .then((data) => setLocations(data));
    }, []);


    //Wyniki wyszukiwania
    useEffect(() => {
        fetch("http://localhost/Jancur-Projekt/search_vehicle.php?" + searchParams.toString())
            .then((res) => res.json())
            .then((data) => setResults(data));
    }, [searchParams]);



    return (
        <>
            <Header />
        </>
    );
}