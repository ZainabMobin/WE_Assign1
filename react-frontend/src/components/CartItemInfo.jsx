export default function CartItemInfo({name, desc}){
    return(
        <>
        <div className="cart-item-info">
            <h3 className="cart-item-name">{name}</h3>
            <span className="cart-item-spec">{desc}</span>
        </div>
        </>
    );
}