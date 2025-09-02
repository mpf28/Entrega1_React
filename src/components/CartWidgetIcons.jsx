import { BsCart4 } from "react-icons/bs";

const CartWidgetIcons = () => {
  return (
    <div className="cart-widget">
      <BsCart4 size={24} color="white" />
      <span className="cart-badge">3</span>
    </div>
  )
}

export default CartWidgetIcons;
