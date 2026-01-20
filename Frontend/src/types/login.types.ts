import * as React from "react";

export interface LoginFormProps {
    loginEmail: string
    setLoginEmail: (v: string) => void
    loginPassword: string
    setLoginPassword: (v: string) => void
    loginError: string
    handleLogin: (e: React.FormEvent) => void

    regEmail: string
    setRegEmail: (v: string) => void
    regPassword: string
    setRegPassword: (v: string) => void
    regName: string
    setRegName: (v: string) => void
    regPhone: string
    setRegPhone: (v: string) => void
    regError: string
    regSuccess: string
    handleRegister: (e: React.FormEvent) => void
}
