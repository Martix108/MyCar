import { useState } from 'react'
import "./LoginForm.css"
import Header from "../Header/Header.tsx"
import { useAuth } from '../../hooks/useAuth'
import type { LoginCredentials, RegisterData } from '../../types'

export default function LoginForm() {
    const { login, register } = useAuth()

    const [loginEmail, setLoginEmail] = useState('')
    const [loginPassword, setLoginPassword] = useState('')
    const [loginError, setLoginError] = useState('')

    const [regEmail, setRegEmail] = useState('')
    const [regPassword, setRegPassword] = useState('')
    const [regName, setRegName] = useState('')
    const [regPhone, setRegPhone] = useState('')
    const [regError, setRegError] = useState('')
    const [regSuccess, setRegSuccess] = useState('')

    // --- LOGOWANIE ---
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
        } catch (err: any) {
            console.error(err)
            setLoginError(err?.response?.data?.message || 'Nieprawidłowy email lub hasło')
        }
    }

    // --- REJESTRACJA ---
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
        } catch (err: any) {
            console.error(err)
            setRegError(err?.response?.data?.message || 'Błąd rejestracji')
            setRegSuccess('')
        }
    }

    return (
        <>
            <Header />
            <div className="main-container">
                {/* LOGOWANIE */}
                <form className="login" onSubmit={handleLogin}>
                    <div className="login-title">ZALOGUJ SIĘ</div>
                    <input type="text" placeholder="EMAIL:" className="login-text" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} required />
                    <input type="password" placeholder="HASŁO:" className="login-text" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} required />
                    {loginError && <div className="login-error">{loginError}</div>}
                    <div className="login-form-button">
                        <button type="submit">Zaloguj się</button>
                    </div>
                </form>

                {/* REJESTRACJA */}
                <form className="register" onSubmit={handleRegister}>
                    <div className="login-title">ZAREJESTRUJ SIĘ</div>
                    <input type="text" placeholder="EMAIL:" className="login-text" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} required/>
                    <input type="password" placeholder="HASŁO:" className="login-text" value={regPassword} onChange={(e) => setRegPassword(e.target.value)} required/>
                    <input type="text" placeholder="IMIĘ I NAZWISKO:" className="login-text" value={regName} onChange={(e) => setRegName(e.target.value)} required/>
                    <input type="number" placeholder="NUMER TELEFONU:" className="login-text" value={regPhone} onChange={(e) => setRegPhone(e.target.value)} required/>
                    {regSuccess && <div className="register-success">{regSuccess}</div>}
                    {regError && <div className="login-error">{regError}</div>}
                    <div className="login-form-button">
                        <button type="submit">Zarejestruj się</button>
                    </div>
                </form>
            </div>
        </>
    )
}
