import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';

import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx';
import Catalogue from './pages/Catalogue.jsx';
import Cart from './pages/Cart.jsx';

export default function App() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

	const [cartItems, setCartItems] = useState([]);

	function getItemId(item) {
		return item?.prod_id ?? item?.id;
	}

	function handleAddToCart(product) {
		if (!product) return;

		setCartItems((prev) => {
			const targetId = getItemId(product);
			const existingIndex = prev.findIndex((item) => getItemId(item) === targetId);

			const next = existingIndex > -1 ? 
				prev.map((item, idx) =>
					idx === existingIndex
					? { ...item, quantity: (item.quantity ?? 1) + 1 } : item
				)
				: [...prev, { ...product, quantity: 1 }];

			console.log("Added product ID:", product);
			console.log("Cart items:", next);
			return next;
		});
	}

	function cartItemIncrement(prodId) {
		setCartItems((prev) =>
			prev.map((item) =>
				getItemId(item) === prodId
				? { ...item, quantity: (item.quantity ?? 1) + 1 }
				: item
			)
		);
	}

	function cartItemDecrement(prodId) {
		setCartItems((prev) =>
		prev
			.map((item) =>
			getItemId(item) === prodId
				? { ...item, quantity: (item.quantity ?? 1) - 1 }
				: item
			)
			.filter((item) => (item.quantity ?? 1) > 0)
		);
	}

	function cartItemRemove(prodId) {
		setCartItems((prev) => prev.filter((item) => getItemId(item) !== prodId));
	}

	return (
		<BrowserRouter>
		<Routes>
			<Route path="/" element={<Home />} />
			<Route path="/login" element={<Login />} />
			<Route path="/catalogue" element={
				<Catalogue 
					products={products} setProducts={setProducts}
					loading={loading} setLoading={setLoading}
					error={error} setError={setError}
					addToCart={handleAddToCart} />
			}/>
			<Route path="/cart" element={
				<Cart
					cartItems={cartItems}
					onIncrement={cartItemIncrement}
					onDecrement={cartItemDecrement}
					onRemove={cartItemRemove}
				/>
			}/>
		</Routes>
		</BrowserRouter>
	);
}