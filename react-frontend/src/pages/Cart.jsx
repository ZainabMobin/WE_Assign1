import Title from '../components/Title.jsx';
import Navbar from '../components/Navbar.jsx'
import FooterGrid from '../components/FooterGrid.jsx'

export default function Cart() {
    return(
        <>
        <Title title={'Cart'}/>
        <Navbar/>
        

        <FooterGrid hasLocation={false}/>
        </>
    );
}