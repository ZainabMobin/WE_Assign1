import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Title from '../components/Title.jsx';
import Navbar from '../components/Navbar.jsx'
import LoginWrapper from '../components/LoginWrapper.jsx';
import FooterGrid from '../components/FooterGrid.jsx'

import { verifyAuth } from '../services/loginApi.js';

export default function Login({}) {
	const navigate = useNavigate();
	const [loading, setLoading] = useState(false);
	const [authError, setAuthError] = useState("");

   	async function handleSubmit({ email, password }) {
		setLoading(true);
		setAuthError("");

		try {
			const data = await verifyAuth({ email, password });
			console.log("Logged in:", data);
			// redirect to cart
			navigate("/cart", {replace: true})
			
		} catch (err) {
			setAuthError(err.message || "Network error. Please try again.");
		} finally {
			setLoading(false);
		}
	}
    return(
        <>
        <Title title={'Login'}/>
        <Navbar/>
		{authError && <p className='status-msg error-msg'>{authError}</p>}
        <LoginWrapper onSubmit={handleSubmit} disabled={loading}/>
        <FooterGrid hasLocation={false}/>
        </>
    );
}