import Title from '../components/Title.jsx';
import Navbar from '../components/Navbar.jsx'
import LoginWrapper from '../components/LoginWrapper.jsx';
import FooterGrid from '../components/FooterGrid.jsx'

export default function Login() {
    return(
        <>
        <Title title={'Login'}/>
        <Navbar/>
        <LoginWrapper/>
        <FooterGrid hasLocation={false}/>
        </>
    );
}