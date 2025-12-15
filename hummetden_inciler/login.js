import React, { useState } from "react"
import { login } from "../api"

export default function Login({ onLogin }) {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        try {
            const user = await login(email, password)
            onLogin(user)
        } catch (err) {
            setError(err.message)
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Email:</label>
                <input value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div>
                <label>Sifre:</label>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
            </div>
            <button type="submit">Daxil ol</button>
            {error && <p style={{ color: "red" }}>{error}</p>}
        </form>
    )
}
