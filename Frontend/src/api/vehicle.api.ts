import { apiClient } from './client'
import type { Vehicle, RandomVehicle } from '../types'

export const vehicleApi = {
    // Pobierz wszystkie pojazdy
    getAll: (): Promise<Vehicle[]> =>
        apiClient.get('/vehicles'),

    // Pobierz jeden pojazd po ID
    getById: (id: number): Promise<Vehicle> =>
        apiClient.get(`/vehicles/${id}`),

    // Pobierz losowy pojazd
    getRandom: (): Promise<RandomVehicle> =>
        apiClient.get('/vehicles/random'),

    // Dodaj pojazd (tylko zalogowany)
    create: (data: Partial<Vehicle>): Promise<Vehicle> =>
        apiClient.post('/vehicles', data),

    // Aktualizuj pojazd (tylko zalogowany właściciel)
    update: (id: number, data: Partial<Vehicle>): Promise<Vehicle> =>
        apiClient.post(`/vehicles/${id}`, data),

    // Usuń pojazd (tylko zalogowany właściciel)
    remove: (id: number): Promise<void> =>
        apiClient.delete(`/vehicles/${id}`),

    // Wyszukaj
    search: (query: string): Promise<Vehicle[]> =>
        apiClient.get(`/vehicles/search?${query}`),
}
