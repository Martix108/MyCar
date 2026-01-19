import { apiClient } from './client'
import type { Model, CreateModelData } from '../types'

export const modelApi = {
    // wszystkie modele
    getAll: (): Promise<Model[]> =>
        apiClient.get('/models'),

    // jeden model po ID
    getById: (id: number): Promise<Model> =>
        apiClient.get(`/models/${id}`),

    getByBrand: (brandId: number): Promise<Model[]> =>
        apiClient.get(`/models?brandId=${brandId}`),

    // dodanie modelu (tylko admin)
    create: (data: CreateModelData): Promise<Model> =>
        apiClient.post('/models', data),
}