import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../Header/Header'
import './HomePage.css'

import { useBrands } from '../../hooks/useBrands'
import { useModels } from '../../hooks/useModels'
import { useRandomVehicle } from '../../hooks/useRandomVehicle'
import { HomeSearchForm } from '../../components/HomePage/HomePageSearchForm'
import { RandomAd } from '../../components/HomePage/HomePageRandomAd'

export default function HomePage() {
    const navigate = useNavigate()

    const [selectedBrand, setSelectedBrand] = useState('')
    const [selectedModel, setSelectedModel] = useState('')
    const [priceFrom, setPriceFrom] = useState('')
    const [priceTo, setPriceTo] = useState('')
    const [fuel, setFuel] = useState('')
    const [mileageFrom, setMileageFrom] = useState('')
    const [mileageTo, setMileageTo] = useState('')

    const brands = useBrands()
    const models = useModels(selectedBrand)
    const randomVehicle = useRandomVehicle()

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault()

        const params = new URLSearchParams()

        if (selectedBrand) params.set('brandId', selectedBrand)
        if (selectedModel) params.set('modelId', selectedModel)

        if (priceFrom) params.set('priceFrom', priceFrom)
        if (priceTo) params.set('priceTo', priceTo)

        if (mileageFrom) params.set('mileageFrom', mileageFrom)
        if (mileageTo) params.set('mileageTo', mileageTo)

        if (fuel) params.set('fuel', fuel)

        navigate(`/wyszukiwarka?${params.toString()}`)
    }

    return (
        <>
            <Header />
            <div className="home-container">
                <HomeSearchForm
                    brands={brands}
                    models={models}
                    selectedBrand={selectedBrand}
                    selectedModel={selectedModel}
                    priceFrom={priceFrom}
                    priceTo={priceTo}
                    fuel={fuel}
                    mileageFrom={mileageFrom}
                    mileageTo={mileageTo}
                    onBrandChange={setSelectedBrand}
                    onModelChange={setSelectedModel}
                    onPriceFromChange={setPriceFrom}
                    onPriceToChange={setPriceTo}
                    onFuelChange={setFuel}
                    onMileageFromChange={setMileageFrom}
                    onMileageToChange={setMileageTo}
                    onSubmit={handleSearch}
                />

                {randomVehicle && <RandomAd vehicle={randomVehicle} />}
            </div>
        </>
    )
}
