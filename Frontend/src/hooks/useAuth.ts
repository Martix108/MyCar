import { useContext } from 'react'
import { AuthContext } from '../context'
import { authApi } from '../api'
import type { LoginCredentials, RegisterData } from '../types'

export function useAuth() {
    const context = useContext(AuthContext)
    if (!context) throw new Error('useAuth musi być użyty wewnątrz AuthProvider')

    const { user, isAuthenticated, isLoading, setUser } = context

    const login = async (credentials: LoginCredentials) => {
        await authApi.login(credentials)          // ustawia JWT cookie
        const loggedUser = await authApi.me()     // pobiera dane użytkownika
        setUser(loggedUser)
    }

    const logout = async () => {
        await authApi.logout().catch(() => {})
        setUser(null)
    }

    const register = async (data: RegisterData) => {
        return authApi.register(data)
    }

    return { user, isAuthenticated, isLoading, login, logout, register }
}
