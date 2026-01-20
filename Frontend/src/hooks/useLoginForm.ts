import { useState } from 'react'
import { useAuth } from './useAuth'
import type { LoginCredentials, RegisterData } from '../types'
import * as React from "react";

export function useLoginForm() {
    const { login, register } = useAuth()

    // --- Logowanie ---
    const [loginEmail, setLoginEmail] = useState('')
    const [loginPassword, setLoginPassword] = useState('')
    const [loginError, setLoginError] = useState('')

    // --- Rejestracja ---
    const [regEmail, setRegEmail] = useState('')
    const [regPassword, setRegPassword] = useState('')
    const [regName, setRegName] = useState('')
    const [regPhone, setRegPhone] = useState('')
    const [regError, setRegError] = useState('')
    const [regSuccess, setRegSuccess] = useState('')

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!loginEmail || !loginPassword) {
            setLoginError('Wszystkie pola muszą być wypełnione')
            return
        }
        try {
            await login({ email: loginEmail, password: loginPassword } as LoginCredentials)
            setLoginError('')
            alert('Zalogowano pomyślnie!')
        } catch (err: unknown) {
            if (err instanceof Error) {
                setLoginError(err.message)
            } else {
                setLoginError('Nieprawidłowy email lub hasło')
            }
        }
    }

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!regEmail || !regPassword || !regName || !regPhone) {
            setRegError('Wszystkie pola rejestracji muszą być wypełnione')
            setRegSuccess('')
            return
        }
        if (!/^\S+@\S+\.\S+$/.test(regEmail)) {
            setRegError('Nieprawidłowy format adresu e-mail.')
            setRegSuccess('')
            return
        }
        if (!/^[0-9]{9}$/.test(regPhone)) {
            setRegError('Numer telefonu musi zawierać dokładnie 9 cyfr.')
            setRegSuccess('')
            return
        }

        try {
            const data: RegisterData = { email: regEmail, password: regPassword, name: regName, phoneNumber: regPhone }
            await register(data)
            setRegError('')
            setRegSuccess('Rejestracja zakończona sukcesem.')
            setRegEmail('')
            setRegPassword('')
            setRegName('')
            setRegPhone('')
        } catch (err: unknown) {
            if (err instanceof Error) {
                setRegError(err.message)
            } else {
                setRegError('Błąd rejestracji')
            }
            setRegSuccess('')
        }
    }

    return {
        loginEmail,
        setLoginEmail,
        loginPassword,
        setLoginPassword,
        loginError,
        handleLogin,

        regEmail,
        setRegEmail,
        regPassword,
        setRegPassword,
        regName,
        setRegName,
        regPhone,
        setRegPhone,
        regError,
        regSuccess,
        handleRegister,
    }
}
