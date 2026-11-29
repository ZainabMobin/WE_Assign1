import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx';
import Catalogue from './pages/Catalogue.jsx';
import Cart from './pages/Cart.jsx';

export default function App() {
	return(
		<BrowserRouter>
		 <Routes>
			<Route path="/" element={<Home />} />
			<Route path="/login" element={<Login />} />
			<Route path="/catalogue" element={<Catalogue />} />
			<Route path="/cart" element={<Cart />} />
		 </Routes>
		</BrowserRouter>
	);
}