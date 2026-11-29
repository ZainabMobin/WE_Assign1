import Title from '../components/Title.jsx';
import Navbar from '../components/Navbar.jsx'
import FooterGrid from '../components/FooterGrid.jsx'

export default function Catalogue() {
    return(
        <>
        <Title title={'Catalogue'}/>
        <Navbar/>
        

        <FooterGrid hasLocation={false}/>
        </>
    );
}