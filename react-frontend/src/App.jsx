import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home.jsx'

export default function App() {
	return(
		<BrowserRouter>
		 <Routes>
			<Route path="/" element={<Home />} />
			<Route path="/home" element={<Home />} />

			{/* 
			<Route path="/catalogue" element={<Catalogue />} />
			<Route path="/cart" element={<Cart />} />
			<Route path="/login" element={<Login />} />
			 */}
		 </Routes>
		</BrowserRouter>
	);
}