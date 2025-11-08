import { useState } from "react";

const Card = ({ shoe, addToCart }) => {
    const [loaded, setLoaded] = useState(false);
    const handleAddToCart = () => {
        addToCart(shoe);
    }
    return (
        <div style={{ display: "flex", flexDirection: `column`, borderBottom: "1px solid", paddingBottom: "0.5rem" }}>
            <div>
                <img src={`images/` + shoe.name + `.jpg`} alt={shoe.name} style={{ width: "100%", height: "200px", objectFit: "cover", userSelect: "none" }}
                    loading="lazy"
                    onLoad={() => setLoaded(true)}
                    className={`fancy-image ${loaded ? "loaded" : ""}`} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", width: "100%", padding: "0.8rem 0.3rem" }}>
                <h4 className="shoe-name-product stack-sans-notch">{shoe.name}</h4>
                <p className="stack-sans-notch" style={{ fontStyle: "italic", fontSize: "medium" }}>Price: ${shoe.price}</p>
            </div>
            <button className="stack-sans-notch" onClick={handleAddToCart} style={{ userSelect: "none", backgroundColor: "#111111", borderRadius: "0.5rem", border: "none", padding: "0.5rem 1rem", color: "white", fontSize: "small", fontWeight: "bold", cursor: "pointer" }}>Add to Cart</button>
        </div >
    )
}

export default Card
