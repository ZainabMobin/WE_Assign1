import Title from '../components/Title.jsx';
import Navbar from '../components/Navbar.jsx';
import CartContainer from '../components/CartContainer.jsx';
import FooterGrid from '../components/FooterGrid.jsx';

import { MOCK_IMG_LIST } from '../data/mockImg.jsx'; 

export default function Cart({ cartItems, onIncrement, onDecrement, onRemove }) {
    return(
        <>
        <Title title={'Cart'}/>
        <Navbar/>
        <CartContainer
            cartItemList={cartItems}
            srcList={MOCK_IMG_LIST}
            onIncrement={onIncrement}
            onDecrement={onDecrement}
            onRemove={onRemove}
        />
        <FooterGrid hasLocation={false}/>
        </>
    );
}