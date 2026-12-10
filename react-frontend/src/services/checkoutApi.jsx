const API_BASE = "http://localhost:5000";

export async function postCheckout({ items = [], returnDate = "", email = "", id } = {}) {
    const formattedItems = (Array.isArray(items) ? items : []).map((item) => ({
        prod_id: Number(item.prod_id ?? item.prodId ?? item.id),
        quantity: Number(item.quantity ?? 1),
    }));

    try {
        const response = await fetch(`${API_BASE}/checkout`, {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
            },
            body: JSON.stringify({
                items: formattedItems,
                return_date: returnDate,
                userEmail: email,
                userId: id,
            }),
        });

        const data = await response.json().catch(() => ({}));

        return {
            ok: response.ok,
            status: response.status,
            data,
        };
    } catch (err) {
        return {
            ok: false,
            status: 0,
            data: {
                error: err?.message || "Network error while submitting checkout",
            },
        };
    }
}