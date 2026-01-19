import type { ApiError } from '../types'

class ApiClient {
    private baseUrl = '/api'

    private async handleResponse<T>(response: Response): Promise<T> {
        if (!response.ok) {
            const error = await response.json() as ApiError
            throw new Error(error.message || 'Wystąpił błąd')
        }

        if (response.status === 204) {
            return undefined as T
        }

        return await response.json() as Promise<T>
    }

    async get<T>(endpoint: string): Promise<T> {
        const response = await fetch(`${this.baseUrl}${endpoint}`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
        })
        return this.handleResponse<T>(response)
    }

    async post<T>(endpoint: string, data?: unknown): Promise<T> {
        const response = await fetch(`${this.baseUrl}${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: data ? JSON.stringify(data) : undefined,
            credentials: 'include',
        })
        return this.handleResponse<T>(response)
    }

    async patch<T>(endpoint: string, data?: unknown): Promise<T> {
        const response = await fetch(`${this.baseUrl}${endpoint}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: data ? JSON.stringify(data) : undefined,
            credentials: 'include',
        })
        return this.handleResponse<T>(response)
    }

    async delete<T>(endpoint: string): Promise<T> {
        const response = await fetch(`${this.baseUrl}${endpoint}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
        })
        return this.handleResponse<T>(response)
    }

    async uploadFiles<T>(endpoint: string, files: File[]): Promise<T> {
        const formData = new FormData()

        files.forEach((file) => {
            formData.append('files', file)
        })

        const response = await fetch(`${this.baseUrl}${endpoint}`, {
            method: 'POST',
            body: formData,
            credentials: 'include',
        })
        return this.handleResponse<T>(response)
    }

    // Basic Auth dla logowania
    async loginWithBasicAuth(email: string, password: string): Promise<Response> {
        const basicAuth = btoa(`${email}:${password}`)
        const response = await fetch(`${this.baseUrl}/auth/login`, {
            method: 'POST',
            headers: {
                'Authorization': `Basic ${basicAuth}`,
            },
            credentials: 'include',
        })

        if (!response.ok) {
            const error = await response.json() as ApiError
            throw new Error(error.message || 'Błąd logowania')
        }

        return response
    }
}

export const apiClient = new ApiClient()