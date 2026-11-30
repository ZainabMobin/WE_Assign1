import Title from '../components/Title.jsx';
import Navbar from '../components/Navbar.jsx';
import CartContainer from '../components/CartContainer.jsx';
import FooterGrid from '../components/FooterGrid.jsx';

import imgID1 from '../assets/img/1.jpeg';
import imgID2 from '../assets/img/2.jpeg';
import imgID3 from '../assets/img/3.png';
import imgID4 from '../assets/img/4.png';
import imgID5 from '../assets/img/5.jpg';
import imgID6 from '../assets/img/6.jpg';
import imgID7 from '../assets/img/7.jpg';

export const CART_ITEMS = [
  {
    prod_id: 1,
    name: "Spotlight",
    desc: "18W golden beam, adjustable mount",
    categories: ["Electronics", "Staging"],
    colours: ["Gold"],
    stock: 17,
  },
  {
    prod_id: 2,
    name: "Flood Light",
    desc: "20W wide-angle LED, IP65 rated",
    categories: ["Electronics"],
    colours: ["White"],
    stock: 18,
  },
  {
    prod_id: 6,
    name: "RGB LED Strip",
    desc: "Flexible 5m strip",
    categories: ["Electronics", "Staging"],
    colours: ["Red", "Green", "Blue"],
    stock: 20,
  },
];

export const ITEM_IMAGE_MAP = {
    1: imgID1,
    2: imgID2,
    3: imgID3,
    4: imgID4,
    5: imgID5,
    6: imgID6,
    7: imgID7,
}


export default function Cart() {
    return(
        <>
        <Title title={'Cart'}/>
        <Navbar/>
        
        <CartContainer cartItemList={CART_ITEMS} srcList={ITEM_IMAGE_MAP}/>
        <FooterGrid hasLocation={false}/>
        </>
    );
}