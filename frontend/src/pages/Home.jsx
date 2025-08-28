import { Link } from "react-router-dom"

function Home() {
  return (
    <div className="text-center py-20 bg-purple-100 min-h-screen">
      <h1 className="text-4xl font-bold text-purple-700">Welcome to Olcademy Perfume Shop</h1>
      <p className="mt-4 text-lg text-gray-700">Discover the finest collection of perfumes curated for you.</p>
      <Link 
        to="/products" 
        className="mt-6 inline-block bg-purple-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-purple-700"
      >
        Shop Now
      </Link>
    </div>
  )
}

export default Home
