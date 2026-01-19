import { apiClient } from './client'
import type {Brand, CreateBrandData} from '../types'

export const brandApi = {
    //Pobierz wszystkie marki
    getAll: (): Promise<Brand[]> =>
        apiClient.get('/brand'),

    //Pobierz jedną markę po ID
    getById: (id: number): Promise<Brand> =>
        apiClient.get(`/brand/${id}`),

    //Dodaj nową markę (tylko admin)
    create: (data: CreateBrandData): Promise<Brand> =>
        apiClient.post('/brand', data),
}