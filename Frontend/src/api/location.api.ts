import { apiClient } from './client'
import type { Location, CreateLocationData } from '../types'

export const locationApi = {
    // Pobierz wszystkie lokalizacje
    getAll: (): Promise<Location[]> =>
        apiClient.get('/locations'),

    // Pobierz jedną lokalizację po ID
    getById: (id: number): Promise<Location> =>
        apiClient.get(`/locations/${id}`),

    // Dodaj nową lokalizację
    create: (data: CreateLocationData): Promise<Location> =>
        apiClient.post('/locations', data),
}
