import { useEffect, useState } from 'react'
import { vehicleApi } from '../api'
import type { Vehicle } from '../types'


export function useSearchVehicles(searchParams: URLSearchParams) {
    const [results, setResults] = useState<Vehicle[]>([])
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        setLoading(true)

        vehicleApi
            .search(searchParams.toString())
            .then(setResults)
            .finally(() => setLoading(false))

    }, [searchParams])

    return { results, loading }
}
