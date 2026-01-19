import { apiClient } from './client'
import type { Photo } from '../types'

export const photoApi = {
    // Pobranie wszystkich zdjęć dla pojazdu
    getAll: (vehicleId: number): Promise<Photo[]> =>
        apiClient.get(`/vehicles/${vehicleId}/photos`),

    // Pobranie głównego zdjęcia
    getMain: (vehicleId: number): Promise<Photo> =>
        apiClient.get(`/vehicles/${vehicleId}/photos/main`),

    // Wgranie zdjęć dla pojazdu (tablica plików)
    upload: (vehicleId: number, files: File[]): Promise<Photo[]> =>
        apiClient.uploadFiles(`/vehicles/${vehicleId}/photos`, files),

    // Usunięcie wszystkich zdjęć dla pojazdu
    deleteAll: (vehicleId: number): Promise<void> =>
        apiClient.delete(`/vehicles/${vehicleId}/photos`),

    // URL do pliku
    getUrl: (vehicleId: number, photoId: number): string =>
        `/api/vehicles/${vehicleId}/photos/${photoId}`,
}
