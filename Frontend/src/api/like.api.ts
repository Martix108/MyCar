import { apiClient } from './client'
import type { Like, CreateLikeData } from '../types'

export const likeApi = {

  getAll: (params?: { userId?: number; vehicleId?: number }): Promise<Like[]> => {
    const query = new URLSearchParams()

    if (params?.userId !== undefined) {
      query.append('userId', String(params.userId))
    }

    if (params?.vehicleId !== undefined) {
      query.append('vehicleId', String(params.vehicleId))
    }

    const qs = query.toString()
    return apiClient.get(`/likes${qs ? `?${qs}` : ''}`)
  },

  getById: (id: number): Promise<Like> =>
    apiClient.get(`/likes/${id}`),

  create: (data: CreateLikeData): Promise<Like> =>
    apiClient.post('/likes', data),

  removeByVehicle: (vehicleId: number): Promise<Like> =>
    apiClient.delete(`/likes/${vehicleId}`),
}
