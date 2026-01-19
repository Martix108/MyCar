import { useEffect, useState } from 'react'
import { vehicleApi } from '../api'
import type { RandomVehicle } from '../types'

export function useRandomVehicle() {
    const [vehicle, setVehicle] = useState<RandomVehicle | null>(null)

    useEffect(() => {
        vehicleApi.getRandom()
            .then(setVehicle)
            .catch(console.error)
    }, [])

    return vehicle
}
