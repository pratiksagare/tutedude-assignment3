import { useMemo } from "react";
import CartCard from "./CartCard";

const Cart = ({ items, addToCart, removeFromCart }) => {
    const handleRemoveFromCart = (id) => {
        removeFromCart(id);
    }
    const handleAddToCart = (shoe) => {
        addToCart(shoe);
    }
    const calculateTotal = useMemo(() => {
        return items.reduce((total, shoe) => total + (shoe.price * shoe.quantity), 0);
    }, [items]);
    return (
        <div style={{ position: "sticky" }}>
            {
                items.length === 0 && <h4 className="stack-sans-notch" style={{ padding: "1rem 0.2rem" }}>Your cart is empty</h4>
            }
            {
                items.map((shoe) => (
                    <CartCard key={shoe.shoeId} shoe={shoe} addToCart={() => handleAddToCart(shoe)} removeFromCart={() => handleRemoveFromCart(shoe.shoeId)} />
                ))
            }
            <div style={{ borderTop: "1px solid gray", paddingTop: "1rem", marginTop: "1rem" }}>
                <h3 className="stack-sans-notch">Total: ${calculateTotal.toFixed(2)}</h3>
            </div>
        </div>
    )
}

export default Cart
