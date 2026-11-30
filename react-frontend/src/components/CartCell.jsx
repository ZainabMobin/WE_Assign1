import CartItemImgBox from "./CartItemImgBox.jsx";
import CartItemInfo from "./CartItemInfo.jsx";
import CartItemControl from "./CartItemControl.jsx";
import CartItemRemoveBtn from "./CartItemRemoveBtn.jsx";

export default function CartCell({item, imageSource}){
    return(
        <>
        <div className="cart-cell-item">

            <CartItemImgBox imageSrc={imageSource} alt={item.name}/>
            <CartItemInfo name={item.name} desc={item.desc}/>
            <CartItemControl dataId={item.prod_id}/>
            <CartItemRemoveBtn dataId={item.prod_id}/>
        
        </div>

        </>
    );
}