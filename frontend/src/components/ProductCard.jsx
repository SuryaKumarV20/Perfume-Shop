import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <div
      className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg cursor-pointer transform hover:scale-105 transition"
      onClick={() => navigate(`/products/${product._id}`)}
    >
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded-md"
      />
      <h3 className="text-lg font-semibold mt-2">{product.name}</h3>
      <p className="text-gray-600">{product.description}</p>
      <p className="text-purple-600 font-bold mt-2">${product.price}</p>
    </div>
  );
}
