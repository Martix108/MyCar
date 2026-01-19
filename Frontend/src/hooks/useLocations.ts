import { useEffect, useState } from 'react'
import { locationApi } from '../api'
import type { Location } from '../types'

export function useLocations() {
    const [locations, setLocations] = useState<Location[]>([])

    useEffect(() => {
        locationApi.getAll()
            .then(setLocations)
            .catch(console.error)
    }, [])

    return locations
}
