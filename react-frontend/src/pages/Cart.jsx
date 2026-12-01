import Title from '../components/Title.jsx';
import Navbar from '../components/Navbar.jsx';
import CartContainer from '../components/CartContainer.jsx';
import FooterGrid from '../components/FooterGrid.jsx';

import { MOCK_IMG_LIST } from '../data/mockImg.jsx'; 
import { MOCK_PRODUCTS } from '../data/mockProducts.jsx';

export default function Cart() {
    return(
        <>
        <Title title={'Cart'}/>
        <Navbar/>
        <CartContainer cartItemList={MOCK_PRODUCTS} srcList={MOCK_IMG_LIST}/>
        <FooterGrid hasLocation={false}/>
        </>
    );
}