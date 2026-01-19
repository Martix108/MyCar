export interface Vehicle {
    id: number;
    title: string;
    description: string;
    price: number;
    mileage: number;
    year: number;

    fuel: 'Benzyna' | 'Diesel' | 'LPG';
    gearbox: 'Automatyczna' | 'Manualna';
    bodyType: 'Coupe' | 'Kombi' | 'Kompakt' | 'Sedan' | 'SUV';
    driveMode: 'Cztery_na_cztery' | 'Na_przednie_kola' | 'Na_tylnie_kola';
    color: 'Bialy' | 'Czarny' | 'Srebrny' | 'Szary' | 'Czerwony' | 'Niebieski' | 'Granatowy' | 'Zielony' | 'Zolty' | 'Brazowy';

    brandId: number;
    modelId: number;
    locationId: number;
    userId: number;

    brand: { id: number; name: string };
    model: { id: number; name: string };
    location: { id: number; city: string };
    user: { id: number; name: string };

    photos: { id: number; url: string; isMain: boolean }[];
    likes: { id: number; userId: number; vehicleId: number }[];
}

export interface RandomVehicle {
    id: number;
    price: number;
    mileage: number;
    year: number;
    mainPhotoId: number | null;
    brand: { id: number; name: string };
    model: { id: number; name: string };
}