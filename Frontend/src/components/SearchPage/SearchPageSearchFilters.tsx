import type { Brand, Model, Location } from '../../types'
import {
    fuelOptions,
    gearboxOptions,
    bodyTypeOptions,
    driveModeOptions,
    colorOptions,
} from './SearchPageSearchOptions.ts'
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
                onChange={v => set("brand", v)}
            />

            {/* MODEL */}
            <SelectField
                value={get("model")}
                placeholder={brand ? "WYBIERZ MODEL:" : "WYBIERZ MARKĘ:"}
                options={models.map(m => ({ value: String(m.id), label: m.name }))}
                disabled={!brand}
                onChange={v => set("model", v)}
            />

            {/* CENA */}
            <RangeField
                from={get("price_min")}
                to={get("price_max")}
                placeholderFrom="CENA OD:"
                placeholderTo="CENA DO:"
                onFromChange={v => set("price_min", v)}
                onToChange={v => set("price_max", v)}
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
                from={get("mileage_min")}
                to={get("mileage_max")}
                placeholderFrom="PRZEBIEG OD:"
                placeholderTo="PRZEBIEG DO:"
                onFromChange={v => set("mileage_min", v)}
                onToChange={v => set("mileage_max", v)}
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
                value={get("location")}
                placeholder="LOKALIZACJA:"
                options={locations.map(l => ({ value: String(l.id), label: l.city }))}
                onChange={v => set("location", v)}
            />

            {/* NADWOZIE */}
            <SelectField
                value={get("body_type")}
                placeholder="TYP NADWOZIA:"
                options={bodyTypeOptions.map(v => ({ value: v, label: v }))}
                onChange={v => set("body_type", v)}
            />

            {/* ROK */}
            <RangeField
                from={get("year_min")}
                to={get("year_max")}
                placeholderFrom="ROK OD:"
                placeholderTo="ROK DO:"
                onFromChange={v => set("year_min", v)}
                onToChange={v => set("year_max", v)}
            />

            {/* NAPĘD */}
            <SelectField
                value={get("drive_mode")}
                placeholder="NAPĘD:"
                options={driveModeOptions}
                onChange={v => set("drive_mode", v)}
            />

            {/* KOLOR */}
            <SelectField
                value={get("color")}
                placeholder="KOLOR:"
                options={colorOptions.map(v => ({ value: v, label: v }))}
                onChange={v => set("color", v)}
            />

            <div className="form-button">
                <button type="button" onClick={clear}>
                    WYCZYŚĆ
                </button>
            </div>
        </form>
    )
}
