import { useState } from "react"

function Cart() {
  const [cart] = useState([]) // Later connect with global state / backend

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      {cart.length === 0 ? (
        <p className="text-gray-600">Your cart is empty.</p>
      ) : (
        <ul>
          {cart.map((item, index) => (
            <li key={index} className="border-b py-2">{item.name} - ${item.price}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Cart
