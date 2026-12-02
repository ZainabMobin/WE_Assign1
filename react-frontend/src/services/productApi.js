const API_BASE = "http://localhost:5000";

export async function fetchProducts() {
    const response = await fetch(`${API_BASE}/product`);

    if (!response.ok) {
        throw new Error(`Failed to fetch products (${response.status})`);
    }

    const payload = await response.json();
    
    return payload.data;
}