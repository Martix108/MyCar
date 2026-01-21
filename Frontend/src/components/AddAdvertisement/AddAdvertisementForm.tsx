import React from "react";
import type { AddForm } from "../../hooks/useAddAdvertisement.ts";
import type { Brand, Model, Location } from "../../types";

interface AddAdvertisementFormProps {
    brands: Brand[];
    models: Model[];
    locations: Location[];
    form: AddForm;
    error: string;
    loading: boolean;
    setPhotos: (files: FileList | null) => void;
    handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
    handleSubmit: (e: React.FormEvent) => void;
}

export function AddAdvertisementForm({
                                         brands, models, locations, form, error, loading,
                                         setPhotos, handleChange, handleSubmit
                                     }: AddAdvertisementFormProps) {
    if (loading) return <div>Ładowanie...</div>;

    return (
        <form className="main-container-add-advertisement" onSubmit={handleSubmit}>
            <div className="main-container-rows">
                <div className="ad-data-left">
                    <select name="brand" value={form.brand} onChange={handleChange} required>
                        <option value="">MARKA POJAZDU:</option>
                        {brands.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                    </select>

                    <select name="model" value={form.model} onChange={handleChange} required disabled={!models.length}>
                        <option value="">MODEL:</option>
                        {models.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                    </select>

                    <input type="number" name="price" placeholder="CENA:" required onChange={handleChange} />
                    <select name="fuel" value={form.fuel} onChange={handleChange} required>
                        <option value="">TYP PALIWA:</option>
                        <option value="Benzyna">Benzyna</option>
                        <option value="Diesel">Diesel</option>
                        <option value="LPG">LPG</option>
                    </select>
                    <input type="number" name="mileage" placeholder="PRZEBIEG:" required onChange={handleChange} />
                    <select name="gearbox" value={form.gearbox} onChange={handleChange} required>
                        <option value="">SKRZYNIA BIEGÓW:</option>
                        <option value="Automatyczna">Automatyczna</option>
                        <option value="Manualna">Manualna</option>
                    </select>
                </div>

                <div className="ad-data-right">
                    <select name="location" value={form.location} onChange={handleChange} required>
                        <option value="">LOKALIZACJA:</option>
                        {locations.map(l => <option key={l.id} value={l.id}>{l.city}</option>)}
                    </select>

                    <select name="body_type" value={form.body_type} onChange={handleChange} required>
                        <option value="">TYP NADWOZIA:</option>
                        <option value="Coupe">Coupe</option>
                        <option value="Kombi">Kombi</option>
                        <option value="Kompakt">Kompakt</option>
                        <option value="Sedan">Sedan</option>
                        <option value="SUV">SUV</option>
                    </select>

                    <input type="number" name="year" placeholder="ROK PRODUKCJI:" required onChange={handleChange} />

                    <select name="drive_mode" value={form.drive_mode} onChange={handleChange} required>
                        <option value="">NAPĘD:</option>
                        <option value="Cztery_na_cztery">4x4</option>
                        <option value="Na_przednie_kola">Na przednie koła</option>
                        <option value="Na_tylnie_kola">Na tylnie koła</option>
                    </select>

                    <select name="color" value={form.color} onChange={handleChange} required>
                        <option value="">KOLOR:</option>
                        <option value="Bialy">Biały</option>
                        <option value="Czarny">Czarny</option>
                        <option value="Srebrny">Srebrny</option>
                        <option value="Szary">Szary</option>
                        <option value="Czerwony">Czerwony</option>
                        <option value="Niebieski">Niebieski</option>
                        <option value="Granatowy">Granatowy</option>
                        <option value="Zielony">Zielony</option>
                        <option value="Zółty">Żółty</option>
                        <option value="Brazowy">Brązowy</option>
                    </select>

                    <input type="file" multiple accept="image/*" required onChange={e => setPhotos(e.target.files)} />
                </div>
            </div>

            <input type="text" name="title" className="main-container-title" placeholder="TYTUŁ OGŁOSZENIA:" required onChange={handleChange} />
            <textarea name="description" className="my-data-right-title" placeholder="OPIS OGŁOSZENIA:" required onChange={handleChange} />

            {error && <div className="login-error">{error}</div>}

            <div className="form-button">
                <button type="reset" className="form-button-red">WYCZYŚĆ DANE</button>
                <button type="submit" className="form-button-green">DODAJ OGŁOSZENIE</button>
            </div>
        </form>
    );
}
