import { useMediaQuery } from "react-responsive";

const Navbar = ({ openCart, items }) => {
    const isTablet = useMediaQuery({ query: '(max-width:900px)' });
    return (
        <div style={{ width: "100%", display: "flex", justifyContent: isTablet ? "space-between" : "center", alignItems: "center", padding: "1rem 0.5rem", gap: "1rem" }} className="stack-sans-notch regular">
            <div style={{ userSelect: "none" }}>SHOES</div>
            {isTablet && <span onClick={openCart} style={{ cursor: "pointer", userSelect: "none" }}>Cart ({items})</span>}
        </div>
    )
}

export default Navbar
