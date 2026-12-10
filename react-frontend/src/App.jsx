import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';

import { fetchProducts } from './services/productApi.js';
import { postCheckout } from './services/checkoutApi.jsx'
	
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx';
import Catalogue from './pages/Catalogue.jsx';
import Cart from './pages/Cart.jsx';

export default function App() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

	const [cartItems, setCartItems] = useState([]);

	// submit checkout request
	async function handleSubmitCheckout({ email, returnDate }) {
		if (cartItems.length === 0) {
			return {
				ok: false,
				status: 400,
				data: { error: "Your cart is empty." },
			};
		}

		try {
			const result = await postCheckout({
				items: cartItems,
				returnDate,
				email,
			});

			if (result.ok) {
				setCartItems([]);
			}

			return result;
		} catch (err) {
			return {
				ok: false,
				status: 0,
				data: { error: err.message || "Network error during checkout." },
			};
		}
	}

	// fetch products from backend
	useEffect(() => {
        let isActive = true;
        async function loadProducts(){
            try{
                setLoading(true);
                setError(null);
                const items = await fetchProducts();
                
                if (isActive)
                    setProducts(items);
            } catch(err){
                if (isActive)
                    setError(err.message || "Error could not load products");
            } finally{
                if(isActive)
                    setLoading(false);
            }
        }

        loadProducts();
        return () => {
            isActive = false;
        }
    }, []);

	function getItemId(item) {
		return item?.prod_id ?? item?.id;
	}

	function handleAddToCart(productID) {
		if (!productID) return;
		
		console.log("Got product ID to add:", productID);
		console.log("Cart items Before:", cartItems);

		setCartItems((prev) => {
			const targetId = productID;
			console.log("Target ID: ", targetId);
			const existingIndex = prev.findIndex((item) => getItemId(item) === targetId);
			console.log("existing Index: ", existingIndex);

			if (existingIndex > -1) {
				return prev.map((item, idx) => 
					idx === existingIndex ? 
						{id: item.id, quantity: ( (item.quantity ?? 1) + 1 )} : item
				);
			}
			return [...prev, {id: targetId, quantity: 1}];
		});
	}

	function cartItemIncrement(prodId) {
		setCartItems((prev) =>
			prev.map((item) =>
				item.id === prodId
				? { id: item.id, quantity: (item.quantity ?? 1) + 1 }
				: item
			)
		);
	}

	function cartItemDecrement(prodId) {
		setCartItems((prev) =>
		prev.map((item) =>
			item.id === prodId
				? { id: item.id, quantity: (item.quantity ?? 1) - 1 }
				: item
			)
			.filter((item) => (item.quantity ?? 1) > 0)
		);
	}

	function cartItemRemove(prodId) {
		setCartItems((prev) => prev.filter((item) => item.id !== prodId));
	}

	return (
		<BrowserRouter>
		<Routes>
			<Route path="/" element={<Home />} />
			<Route path="/login" element={<Login />} />
			<Route path="/catalogue" element={
				<Catalogue 
					products={products}
					loading={loading}
					error={error}
					addToCart={handleAddToCart} />
			}/>
			<Route path="/cart" element={
				<Cart
					products={products}
					cartItems={cartItems}
					onIncrement={cartItemIncrement}
					onDecrement={cartItemDecrement}
					onRemove={cartItemRemove}
					handleSubmitCheckout={handleSubmitCheckout}
				/>
			}/>
		</Routes>
		</BrowserRouter>
	);
}