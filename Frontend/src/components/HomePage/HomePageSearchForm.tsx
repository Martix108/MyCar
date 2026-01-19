import type { Brand, Model } from '../../types'

interface Props {
    brands: Brand[]
    models: Model[]
    selectedBrand: string
    onBrandChange: (value: string) => void
    onSubmit: (e: React.FormEvent) => void
}

export function HomeSearchForm({
                                   brands,
                                   models,
                                   selectedBrand,
                                   onBrandChange,
                                   onSubmit,
                               }: Props) {
    return (
        <form className="home-form-section" onSubmit={onSubmit}>
            <select value={selectedBrand} onChange={(e) => onBrandChange(e.target.value)}>
                <option value="">MARKA POJAZDU:</option>
                {brands.map((brand) => (
                    <option key={brand.id} value={brand.id}>
                        {brand.name}
                    </option>
                ))}
            </select>

            <select disabled={!selectedBrand}>
                <option value="">
                    {selectedBrand ? "WYBIERZ MODEL:" : "WYBIERZ MARKĘ POJAZDU:"}
                </option>
                {models.map((model) => (
                    <option key={model.id} value={model.id}>
                        {model.name}
                    </option>
                ))}
            </select>

            <div className="home-form-row">
                <input type="number" placeholder="CENA OD:" />
                <input type="number" placeholder="CENA DO:" />
            </div>

            <select>
                <option value="">TYP PALIWA:</option>
                <option value="Benzyna">Benzyna</option>
                <option value="Diesel">Diesel</option>
                <option value="LPG">LPG</option>
            </select>

            <div className="home-form-row">
                <input type="number" placeholder="PRZEBIEG OD:" />
                <input type="number" placeholder="PRZEBIEG DO:" />
            </div>

            <div className="home-form-button">
                <button type="submit">SZUKAJ</button>
            </div>
        </form>
    )
}
