export interface User {
    id: number
    email: string
    name: string
    phoneNumber: string
    isAdmin: boolean
}

export interface LoginCredentials {
    email: string
    password: string
}

export interface RegisterData {
    email: string
    password: string
    name: string
    phoneNumber: string
}