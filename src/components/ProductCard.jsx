import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <div className="card">
      <img src={product.image} />
      <h4>{product.title}</h4>
      <p>Rp {product.price}</p>

      <Link to={`/product/${product.id}`}>
        <button>Detail</button>
      </Link>
    </div>
  );
};

export default ProductCard;
