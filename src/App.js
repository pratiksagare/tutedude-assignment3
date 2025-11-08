import { useEffect, useMemo, useState } from 'react';
import Card from './lib/components/Card';
import Cart from './lib/components/Cart';
import Container from './lib/components/Container';
import Navbar from './lib/components/Navbar';
import useGetData from './lib/hooks/useGetData';
import { useMediaQuery } from 'react-responsive';

function App() {
  const [bucketItems, setBucketItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { data: shoesData, error, loading } = useGetData();
  const isTablet = useMediaQuery({ query: '(max-width:900px)' });
  useEffect(() => {
    if (isCartOpen && !isTablet) {
      setIsCartOpen(false);
    }
  }, [isTablet, isCartOpen]);

  const getNoOfItemsInCart = useMemo(() => {
    return bucketItems.reduce((total, item) => total + item.quantity, 0);
  }, [bucketItems]);

  const handleCart = () => {
    setIsCartOpen(prev => !prev);
  }
  const handleAddToCart = (item) => {
    const existingItem = bucketItems.find((i) => i.shoeId === item.shoeId);

    if (existingItem) {
      // ✅ Increase quantity if already in cart
      const updatedCart = bucketItems.map((i) =>
        i.shoeId === item.shoeId ? { ...i, quantity: i.quantity + 1 } : i
      );
      setBucketItems(updatedCart);
    } else {
      // ✅ Add new item with quantity 1
      setBucketItems([...bucketItems, { ...item, quantity: 1 }]);
    }
  };

  const handleRemoveFromCart = (shoeId) => {
    console.log("Removing item with ID:", shoeId);
    const updatedCart = bucketItems
      .map((i) =>
        i.shoeId === shoeId
          ? { ...i, quantity: i.quantity - 1 }
          : i
      )
      .filter((i) => i.quantity > 0); // remove if quantity drops to 0
    setBucketItems(updatedCart);
  };
  if (loading) {
    return <div style={{ width: "100vw", minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
      <h3 className="stack-sans-notch" style={{ color: "black" }}>Loading...</h3>
    </div>
  }

  if (error) {
    return <div style={{ width: "100vw", minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
      <h3 className="stack-sans-notch" style={{ color: "black" }}>Error loading data. Please try again later.</h3>
    </div>
  }

  if (isCartOpen) {
    return <div style={{ width: "100vw", minHeight: "100vh", backgroundColor: "white", padding: "0.5rem", paddingBottom: isTablet ? "1rem" : "0rem", overflowY: "auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem" }}>
        <h3 className="stack-sans-notch" style={{ color: "black" }}>Cart</h3>
        <button className="stack-sans-notch" onClick={handleCart} style={{ backgroundColor: "transparent", color: "black", border: "none", fontSize: "larger", fontWeight: 600, cursor: "pointer" }}>X</button>
      </div>
      <Cart items={bucketItems} addToCart={handleAddToCart} removeFromCart={handleRemoveFromCart} />
    </div>
  }

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      width: "100vw", height: "100vh",
      // alignItems: "center",
      backgroundColor: "white",
      overflow: "hidden"
    }}>
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 20,
          backgroundColor: "white",
          width: "100%",
        }}
      >
        <Container bgColor='white'></Container>
        <Container bgColor='#F5F5F5'>
          <Navbar openCart={handleCart} items={getNoOfItemsInCart} />
        </Container>
        <Container bgColor='white'></Container>
      </div>
      <div style={{
        flex: 1,
        width: "100%",
        overflow: "hidden",
      }}>
        <Container>
          <div style={{
            display: "flex",
            width: "100%",
            overflow: "hidden",
          }}>

            <div style={{
              flex: 2,
              overflowY: "auto",
              padding: "1rem 0.5rem",
              paddingBottom: "4rem",
              height: "100vh",
            }}>
              <h3 className='stack-sans-notch'>Available Shoes</h3>
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
                gap: "1.2rem",
                paddingBottom: "1rem",
              }}>
                {
                  shoesData.map((shoe) => (
                    <Card key={shoe.id} shoe={shoe} addToCart={handleAddToCart} />
                  ))
                }
              </div>
            </div>
            {!isTablet &&
              <div
                style={{
                  flex: 1,
                  position: "sticky",
                  top: 0,
                  height: "100vh",
                  overflowY: "auto",
                  padding: "1rem",
                  paddingBottom: !isTablet ? "6rem" : "0rem",
                  borderLeft: "1px solid gray",
                  backgroundColor: "white",
                }}
              >
                <h3 className='stack-sans-notch'>Cart</h3>
                <Cart items={bucketItems} addToCart={handleAddToCart} removeFromCart={handleRemoveFromCart} />
              </div>
            }
          </div>
        </Container>
      </div >
    </div >
  );
}

export default App;
