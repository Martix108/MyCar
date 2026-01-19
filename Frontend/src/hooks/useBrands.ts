import { useEffect, useState } from 'react'
import { brandApi } from '../api'
import type { Brand } from '../types'

export function useBrands() {
    const [brands, setBrands] = useState<Brand[]>([])

    useEffect(() => {
        brandApi.getAll()
            .then(setBrands)
            .catch(console.error)
    }, [])

    return brands
}
