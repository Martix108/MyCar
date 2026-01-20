import type { LoginFormProps } from '../../types'

export function LoginFormUI({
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
                            }: LoginFormProps) {
    return (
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
    )
}
