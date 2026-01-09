import { useEffect, useState } from "react";

const Cart = () => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(data);
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="container">
      <h2>Keranjang Belanja</h2>

      {cart.length === 0 && <p>Keranjang kosong</p>}

      {cart.map((item, index) => (
        <div key={index} className="cart-item">
          <img src={item.image} />
          <p>{item.title}</p>
          <p>Rp {item.price}</p>
        </div>
      ))}

      <h3>Total: Rp {total.toFixed(2)}</h3>
    </div>
  );
};

export default Cart;
