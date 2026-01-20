import type { Brand, Model, Location } from "../../types";

interface Props {
    brands: Brand[];
    models: Model[];
    locations: Location[];
    selectedBrand: string;
    setSelectedBrand: (id: string) => void;
    brandName: string;
    setBrandName: (v: string) => void;
    modelName: string;
    setModelName: (v: string) => void;
    locationName: string;
    setLocationName: (v: string) => void;
    addBrand: () => void;
    addModel: () => void;
    addLocation: () => void;
}

export function AdminPanelForm({
                                   brands,
                                   selectedBrand, setSelectedBrand,
                                   brandName, setBrandName,
                                   modelName, setModelName,
                                   locationName, setLocationName,
                                   addBrand, addModel, addLocation
                               }: Props) {
    return (
        <div className="main-container-admin">
            {/* Dodawanie marki */}
            <div className="text-title">DODAJ MARKĘ:</div>
            <form className="form-single" onSubmit={e => { e.preventDefault(); void addBrand(); }}>
                <input
                    type="text"
                    placeholder="MARKA"
                    className="main-container-input-single"
                    value={brandName}
                    onChange={e => setBrandName(e.target.value)}
                    required
                />
                <div className="form-button-admin">
                    <button type="submit" className="form-button-green">DODAJ</button>
                </div>
            </form>

            {/* Dodawanie modelu */}
            <div className="text-title">DODAJ MODEL:</div>
            <form className="form-double" onSubmit={e => { e.preventDefault(); void addModel(); }}>
                <div className="form-double-input">
                    <select
                        value={selectedBrand}
                        onChange={e => setSelectedBrand(e.target.value)}
                        className="main-container-input-double"
                        required
                    >
                        <option value="">WYBIERZ MARKĘ</option>
                        {brands.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                    </select>
                    <input
                        type="text"
                        placeholder="MODEL"
                        className="main-container-input-double"
                        value={modelName}
                        onChange={e => setModelName(e.target.value)}
                        required
                    />
                </div>
                <div className="form-button-admin">
                    <button type="submit" className="form-button-green">DODAJ</button>
                </div>
            </form>

            {/* Dodawanie lokalizacji */}
            <div className="text-title">DODAJ LOKALIZACJĘ:</div>
            <form className="form-single" onSubmit={e => { e.preventDefault(); void addLocation(); }}>
                <input
                    type="text"
                    placeholder="LOKALIZACJA"
                    className="main-container-input-single"
                    value={locationName}
                    onChange={e => setLocationName(e.target.value)}
                    required
                />
                <div className="form-button-admin">
                    <button type="submit" className="form-button-green">DODAJ</button>
                </div>
            </form>
        </div>
    );
}
