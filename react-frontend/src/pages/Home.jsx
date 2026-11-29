import Title from '../components/Title.jsx'
import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'
import Process from '../components/Process.jsx'
import FooterDetailed from '../components/FooterDetailed.jsx'
import FooterGrid from '../components/FooterGrid.jsx'

export default function Home() {
    return(
        <>
        <Title title={'GearRig - Home'}/>
        <Navbar/>
        <Hero/>
        <Process/>
        <FooterDetailed/>
        <FooterGrid hasLocation={true}/>
        </>
    );
}