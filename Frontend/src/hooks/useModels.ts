import { useEffect, useState } from 'react'
import { modelApi } from '../api'
import type { Model } from '../types'

export function useModels(brandId: string) {
    const [models, setModels] = useState<Model[]>([])

    useEffect(() => {
        if (!brandId) {
            setModels([])
            return
        }

        modelApi.getByBrand(Number(brandId))
            .then(setModels)
            .catch(console.error)
    }, [brandId])

    return models
}
