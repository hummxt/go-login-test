let accessToken = null
let refreshToken = null
let isRefreshing = false
let refreshQueue = []

const API_URL = "http://localhost:7777"

function processQueue(error, token = null) {
    refreshQueue.forEach(prom => {
        if (error) prom.reject(error)
        else prom.resolve(token)
    })
    refreshQueue = []
}

export async function login(email, password) {
    const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    })
    if (!res.ok) throw new Error("Invalid credentials")
    const data = await res.json()
    accessToken = data.access_token
    refreshToken = data.refresh_token
    return data.user
}

async function refreshAccessToken() {
    if (isRefreshing) {
        return new Promise((resolve, reject) => {
            refreshQueue.push({ resolve, reject })
        })
    }
    isRefreshing = true
    try {
        const res = await fetch(`${API_URL}/refresh`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ refresh_token: refreshToken })
        })
        if (!res.ok) throw new Error("Refresh failed")
        const data = await res.json()
        accessToken = data.access_token
        refreshToken = data.refresh_token
        processQueue(null, accessToken)
        return accessToken
    } catch (err) {
        processQueue(err, null)
        throw err
    } finally {
        isRefreshing = false
    }
}

export async function fetchWithAuth(url, options = {}) {
    if (!accessToken) throw new Error("Not logged in")
    options.headers = {
        ...options.headers,
        "Authorization": `Bearer ${accessToken}`
    }
    let res = await fetch(url, options)
    if (res.status === 401) {
        try {
            await refreshAccessToken()
            options.headers["Authorization"] = `Bearer ${accessToken}`
            res = await fetch(url, options)
        } catch (err) {
            throw err
        }
    }
    return res
}
