export async function $fetch(path, method = "GET", body = {}) {
    const url = new URL(`http://localhost:8000/api-rtub/${path}`)
    let headers = {
        Authorization: `Bearer ${localStorage.getItem('token')}`
    }
    if (method == "GET") {
        url.search = new URLSearchParams(body)
        body = null
    }

    return handleResponse(await fetch(url, { headers, method, body }))
}

async function handleResponse(response) {
    if (response.status == 200 || response.status < 400) {
        try {
            const data = await response.json()
            return data;
        } catch (error) {
            return true;
        }
    }
    if (response.status >= 400 && response.status < 500) {
        const data = await response.json()
        const messages = []
        if (data?.message) messages.push(data?.message)
        if (data?.errors) messages.push(Object.values(data?.errors))
        return { error: true, ...data }
    }
    return { error: true }
}