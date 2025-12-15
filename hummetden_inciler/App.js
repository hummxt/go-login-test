import React, { useState } from "react"
import Login from "./components/Login"
import { fetchWithAuth } from "./api"

export default function App() {
    const [user, setUser] = useState(null)
    const [protectedData, setProtectedData] = useState("")

    const handleLogin = (user) => {
        setUser(user)
    }

    const getProtected = async () => {
        try {
            const res = await fetchWithAuth("http://localhost:7777/protected")
            if (res.ok) {
                const text = await res.text()
                setProtectedData(text)
            }
        } catch (err) {
            setProtectedData("Error: " + err.message)
        }
    }

    return (
        <div>
            {!user && <Login onLogin={handleLogin} />}
            {user && (
                <>
                    <h2>Welcome, {user.name} ({user.role})</h2>
                    <button onClick={getProtected}>Datalari goster</button>
                    {protectedData && <p>{protectedData}</p>}
                    <button onClick={() => setUser(null)}>Cixis etmek</button>
                </>
            )}
        </div>
    )
}
