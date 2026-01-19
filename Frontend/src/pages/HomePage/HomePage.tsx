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
    const [selectedBrand, setSelectedBrand] = useState('')
    const navigate = useNavigate()

    const brands = useBrands()
    const models = useModels(selectedBrand)
    const randomVehicle = useRandomVehicle()

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault()
        navigate('/wyszukiwarka')
    }

    return (
        <>
            <Header />
            <div className="home-container">
                <HomeSearchForm
                    brands={brands}
                    models={models}
                    selectedBrand={selectedBrand}
                    onBrandChange={setSelectedBrand}
                    onSubmit={handleSearch}
                />

                {randomVehicle && <RandomAd vehicle={randomVehicle} />}
            </div>
        </>
    )
}
