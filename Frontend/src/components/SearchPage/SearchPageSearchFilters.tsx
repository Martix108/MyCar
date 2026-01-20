import type { Brand, Model, Location } from '../../types'
import {
    fuelOptions,
    gearboxOptions,
    bodyTypeOptions,
    driveModeOptions,
    colorOptions,
} from './SearchPageSearchOptions.tsx'
import { SelectField } from './SearchPageSelectField.tsx'
import { RangeField } from './SearchPageRangeField.tsx'

interface Props {
    brands: Brand[]
    models: Model[]
    locations: Location[]
    get: (k: string) => string
    set: (k: string, v: string) => void
    clear: () => void
}

export function SearchFilters({ brands, models, locations, get, set, clear }: Props) {
    const brand = get("brand")

    return (
        <form className="form-section" onSubmit={e => e.preventDefault()}>
            {/* MARKA */}
            <SelectField
                value={brand}
                placeholder="MARKA POJAZDU:"
                options={brands.map(b => ({ value: String(b.id), label: b.name }))}
                onChange={v => set("brandId", v)}
            />

            {/* MODEL */}
            <SelectField
                value={get("modelId")}
                placeholder={brand ? "WYBIERZ MODEL:" : "WYBIERZ MARKĘ:"}
                options={models.map(m => ({ value: String(m.id), label: m.name }))}
                disabled={!brand}
                onChange={v => set("modelId", v)}
            />

            {/* CENA */}
            <RangeField
                from={get("priceFrom")}
                to={get("priceTo")}
                placeholderFrom="CENA OD:"
                placeholderTo="CENA DO:"
                onFromChange={v => set("priceFrom", v)}
                onToChange={v => set("priceTo", v)}
            />

            {/* PALIWO */}
            <SelectField
                value={get("fuel")}
                placeholder="TYP PALIWA:"
                options={fuelOptions}
                onChange={v => set("fuel", v)}
            />

            {/* PRZEBIEG */}
            <RangeField
                from={get("mileageFrom")}
                to={get("mileageTo")}
                placeholderFrom="PRZEBIEG OD:"
                placeholderTo="PRZEBIEG DO:"
                onFromChange={v => set("mileageFrom", v)}
                onToChange={v => set("mileageTo", v)}
            />

            {/* SKRZYNIA */}
            <SelectField
                value={get("gearbox")}
                placeholder="SKRZYNIA BIEGÓW:"
                options={gearboxOptions}
                onChange={v => set("gearbox", v)}
            />

            {/* LOKALIZACJA */}
            <SelectField
                value={get("locationId")}
                placeholder="LOKALIZACJA:"
                options={locations.map(l => ({ value: String(l.id), label: l.city }))}
                onChange={v => set("locationId", v)}
            />

            {/* NADWOZIE */}
            <SelectField
                value={get("bodyType")}
                placeholder="TYP NADWOZIA:"
                options={bodyTypeOptions.map(v => ({ value: v, label: v }))}
                onChange={v => set("bodyType", v)}
            />

            {/* ROK */}
            <RangeField
                from={get("yearFrom")}
                to={get("yearTo")}
                placeholderFrom="ROK OD:"
                placeholderTo="ROK DO:"
                onFromChange={v => set("yearFrom", v)}
                onToChange={v => set("yearTo", v)}
            />

            {/* NAPĘD */}
            <SelectField
                value={get("driveMode")}
                placeholder="NAPĘD:"
                options={driveModeOptions}
                onChange={v => set("driveMode", v)}
            />

            {/* KOLOR */}
            <SelectField
                value={get("color")}
                placeholder="KOLOR:"
                options={colorOptions}
                onChange={v => set("color", v)}
            />

            <div className="form-button-search">
                <button type="button" onClick={clear}>
                    WYCZYŚĆ
                </button>
            </div>
        </form>
    )
}
