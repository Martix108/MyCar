import type { Brand, Model } from '../../types'
import * as React from "react";

interface Props {
    brands: Brand[]
    models: Model[]

    selectedBrand: string
    selectedModel: string
    priceFrom: string
    priceTo: string
    mileageFrom: string
    mileageTo: string
    fuel: string

    onBrandChange: (v: string) => void
    onModelChange: (v: string) => void
    onPriceFromChange: (v: string) => void
    onPriceToChange: (v: string) => void
    onFuelChange: (v: string) => void
    onMileageFromChange: (v: string) => void
    onMileageToChange: (v: string) => void

    onSubmit: (e: React.FormEvent) => void
}

export function HomeSearchForm({
                                   brands,
                                   models,
                                   selectedBrand,
                                   selectedModel,
                                   priceFrom,
                                   priceTo,
                                   mileageFrom,
                                   mileageTo,
                                   fuel,
                                   onBrandChange,
                                   onModelChange,
                                   onPriceFromChange,
                                   onPriceToChange,
                                   onMileageFromChange,
                                   onMileageToChange,
                                   onFuelChange,
                                   onSubmit,
                               }: Props) {
    return (
        <form className="home-form-section" onSubmit={onSubmit}>
            <select value={selectedBrand} onChange={(e) => onBrandChange(e.target.value)}>
                <option value="">MARKA POJAZDU:</option>
                {brands.map(b => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                ))}
            </select>

            <select
                value={selectedModel}
                onChange={(e) => onModelChange(e.target.value)}
                disabled={!selectedBrand}
            >
                <option value="">MODEL:</option>
                {models.map(m => (
                    <option key={m.id} value={m.id}>{m.name}</option>
                ))}
            </select>

            <div className="home-form-row">
                <input
                    type="number"
                    placeholder="CENA OD:"
                    value={priceFrom}
                    onChange={(e) => onPriceFromChange(e.target.value)}
                />
                <input
                    type="number"
                    placeholder="CENA DO:"
                    value={priceTo}
                    onChange={(e) => onPriceToChange(e.target.value)}
                />
            </div>

            <select value={fuel} onChange={(e) => onFuelChange(e.target.value)}>
                <option value="">TYP PALIWA:</option>
                <option value="Benzyna">Benzyna</option>
                <option value="Diesel">Diesel</option>
                <option value="LPG">LPG</option>
            </select>

            <div className="home-form-row">
                <input
                    type="number"
                    placeholder="PRZEBIEG OD:"
                    value={mileageFrom}
                    onChange={(e) => onMileageFromChange(e.target.value)}
                />
                <input
                    type="number"
                    placeholder="PRZEBIEG DO:"
                    value={mileageTo}
                    onChange={(e) => onMileageToChange(e.target.value)}
                />
            </div>

            <div className="home-form-button">
                <button type="submit">SZUKAJ</button>
            </div>
        </form>
    )
}

