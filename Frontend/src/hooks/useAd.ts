import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { vehicleApi, photoApi } from '../api'
import type { Vehicle, Photo } from '../types'

export function useAd(adId: string | null) {
    const navigate = useNavigate()

    const [ad, setAd] = useState<Vehicle | null>(null)
    const [photoUrls, setPhotoUrls] = useState<string[]>([])
    const [error, setError] = useState<string>('')

    useEffect(() => {
        if (!adId) {
            navigate('/')
            return
        }

        void (async () => {
            try {
                const vehicle = await vehicleApi.getById(Number(adId))
                setAd(vehicle)

                const photos: Photo[] = await photoApi.getAll(vehicle.id)

                const urls = await Promise.all(
                    photos.map(async (photo) => {
                        const res = await fetch(photoApi.getUrl(vehicle.id, photo.id))
                        const blob = await res.blob()
                        return URL.createObjectURL(blob)
                    })
                )

                setPhotoUrls(urls)
            } catch (e) {
                console.error(e)
                setError('Błąd pobierania ogłoszenia')
            }
        })()
    }, [adId, navigate])

    return { ad, photoUrls, error }
}
