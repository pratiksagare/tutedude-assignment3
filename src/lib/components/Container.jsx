const Container = ({ children, bgColor = "transperent" }) => {
    return (
        <div style={{ width: "100%", display: "flex", justifyContent: "center", backgroundColor: bgColor }}>
            <div style={{ display: "flex", width: "100%", maxWidth: "1200px", minHeight: "0.5rem" }}>
                {children}
            </div>
        </div>
    )
}

export default Container
