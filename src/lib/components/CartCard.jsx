import { useState } from "react";

const CartCard = ({ shoe, addToCart, removeFromCart }) => {
    const [loaded, setLoaded] = useState(false);
    const handleRemoveFromCart = () => {
        removeFromCart(shoe.shoeId);
    }
    return (
        <div
            style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                border: "1px solid gray",
                padding: "0.5rem",
                gap: "1rem",
                marginBottom: "1rem",
            }}
        >
            <img
                src={`images/${shoe.name}.jpg`}
                alt={shoe.name}
                loading="lazy"
                onLoad={() => setLoaded(true)}
                className={`fancy-image ${loaded ? "loaded" : ""}`}
                style={{
                    width: "80px",
                    height: "80px",
                    objectFit: "cover",
                    borderRadius: "8px",
                    userSelect: "none"
                }}
            />
            <div style={{ flex: 1 }}>
                <h5 className="shoe-name stack-sans-notch" style={{ margin: "0 0 0.3rem 0" }}>{shoe.name}</h5>
                <p className="stack-sans-notch" style={{ fontStyle: "italic", fontSize: "small" }} >${shoe.price}</p>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <button
                    className="stack-sans-notch"
                    onClick={handleRemoveFromCart}
                    style={{
                        backgroundColor: "#111111",
                        border: "none",
                        padding: "0.3rem 0.7rem",
                        color: "white",
                        fontSize: "large",
                        fontWeight: "bold",
                        borderRadius: "5px",
                        cursor: "pointer",
                        userSelect: "none"
                    }}
                >
                    −
                </button>
                <span className="stack-sans-notch">{shoe.quantity}</span>
                <button className="stack-sans-notch"
                    onClick={addToCart}
                    style={{
                        backgroundColor: "#111111",
                        border: "none",
                        padding: "0.3rem 0.7rem",
                        color: "white",
                        fontSize: "large",
                        fontWeight: "bold",
                        borderRadius: "5px",
                        cursor: "pointer",
                        userSelect: "none"
                    }}
                >
                    +
                </button>
            </div>
        </div >
    );
};

export default CartCard;
