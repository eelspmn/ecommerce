import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProductById } from "../services/api";

const Detail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    getProductById(id).then(setProduct);
  }, [id]);

  if (!product) return <p>Loading...</p>;

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Produk ditambahkan ke keranjang");
  };

  return (
    <div className="detail">
      <img src={product.image} />
      <div>
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <h3>Rp {product.price}</h3>
        <button onClick={addToCart}>Tambah ke Keranjang</button>
      </div>
    </div>
  );
};

export default Detail;
