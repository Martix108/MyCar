import { useEffect, useState } from 'react'
import { vehicleApi } from '../api'
import type { Vehicle } from '../types'

interface SearchParams {
    brandId?: string
    modelId?: string
    priceFrom?: string
    priceTo?: string
    mileageFrom?: string
    mileageTo?: string
    fuel?: string
    yearFrom?: string
    yearTo?: string
    gearbox?: string
    bodyType?: string
    driveMode?: string
    color?: string
    locationId?: string
}

export function useSearchVehicles(params: SearchParams) {
    const [results, setResults] = useState<Vehicle[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        setLoading(true)
        setError(null)

        const query = new URLSearchParams()
        Object.entries(params).forEach(([key, value]) => {
            if (value) query.set(key, value)
        })

        vehicleApi.getAll()
            .then(data => {
                let filtered = data
                if (params.brandId) filtered = filtered.filter(v => v.brand.id === Number(params.brandId))
                if (params.modelId) filtered = filtered.filter(v => v.model.id === Number(params.modelId))
                if (params.fuel) filtered = filtered.filter(v => v.fuel === params.fuel)
                if (params.priceFrom) filtered = filtered.filter(v => v.price >= Number(params.priceFrom))
                if (params.priceTo) filtered = filtered.filter(v => v.price <= Number(params.priceTo))
                if (params.mileageFrom) filtered = filtered.filter(v => v.mileage >= Number(params.mileageFrom))
                if (params.mileageTo) filtered = filtered.filter(v => v.mileage <= Number(params.mileageTo))

                setResults(filtered)
            })
            .catch(err => setError(err.message))
            .finally(() => setLoading(false))
    }, [params])

    return { results, loading, error }
}
