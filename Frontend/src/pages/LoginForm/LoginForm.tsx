import Header from '../Header/Header'
import { LoginFormUI } from '../../components/LoginForm/LoginFormUI.tsx'
import { useLoginForm } from '../../hooks/useLoginForm.ts'
import "./LoginForm.css"

export default function LoginPage() {
    const form = useLoginForm()

    return (
        <>
            <Header />
            <LoginFormUI {...form} />
        </>
    )
}
