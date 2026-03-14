import React from 'react'
import { useCart } from '../context/CartContext'
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const CartPage = () => {
    const { cartItems, removeFromCart, updateQty, totalItems, totalPrice } = useCart()
    const navigate = useNavigate()

    // console.log("🛒 CartPage Rendered - Items:", cartItems)

    // Empty Cart
    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-50">
                <ShoppingBag className="w-24 h-24 text-gray-300 mb-4" />
                <h2 className="text-3xl font-bold text-gray-800 mb-2">Your Cart is Empty</h2>
                <p className="text-gray-600 mb-6">Add some products to see them here!</p>
                <button
                    onClick={() => navigate('/')}
                    className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                    Continue Shopping
                </button>
            </div>
        )
    }

    // Cart with Items
    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="container mx-auto px-4">
                {/* Header */}
                <h1 className="text-4xl font-bold mb-2">Shopping Cart</h1>
                <p className="text-gray-600 mb-8">{totalItems} items in your cart</p>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-4">
                        {cartItems.map((item) => (
                            <div
                                key={item.id}
                                className="flex flex-col sm:flex-row items-center gap-4 bg-white p-5 rounded-xl shadow-md"
                            >
                                {/* Image */}
                                <img
                                    src={item.image || "https://via.placeholder.com/120"}
                                    alt={item.name}
                                    className="w-28 h-28 object-cover rounded-lg"
                                />

                                {/* Details */}
                                <div className="flex-1">
                                    <h3 className="font-bold text-lg mb-1">{item.name}</h3>
                                    <p className="text-blue-600 font-semibold text-xl">₹{item.price}</p>
                                    {item.category && (
                                        <p className="text-xs text-gray-500 uppercase mt-1">
                                            {item.category.replace('-', ' ')}
                                        </p>
                                    )}
                                </div>

                                {/* Quantity */}
                                <div className="flex items-center gap-3 bg-gray-100 rounded-lg px-4 py-2">
                                    <button
                                        onClick={() => updateQty(item.id, item.qty - 1)}
                                        className="text-gray-600 hover:text-blue-600"
                                        disabled={item.qty <= 1}
                                    >
                                        <Minus size={18} />
                                    </button>
                                    <span className="w-10 text-center font-bold text-lg">{item.qty}</span>
                                    <button
                                        onClick={() => updateQty(item.id, item.qty + 1)}
                                        className="text-gray-600 hover:text-blue-600"
                                    >
                                        <Plus size={18} />
                                    </button>
                                </div>

                                {/* Total */}
                                <div className="text-right min-w-[100px]">
                                    <p className="text-sm text-gray-500">Total</p>
                                    <p className="font-bold text-xl text-green-600">
                                        ₹{(item.price * item.qty).toFixed(0)}
                                    </p>
                                </div>

                                {/* Remove */}
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="text-red-500 hover:text-red-700 p-2"
                                >
                                    <Trash2 size={22} />
                                </button>
                            </div>

                        ))}
                        {/* Line ~90-95 pe yeh hoga */}
                        {cartItems.map((item) => (  // ✅ "item" likho yaha
                            <div key={item.id} className="cart-item">
                                <img src={item.image} alt={item.name} />

                                <div className="item-details">
                                    <h3>{item.name}</h3>

                                    {/* Line 101 - Ab yeh kaam karega */}
                                    <div className="price-section">
                                        {/* Original price (strike-through) */}
                                        {item.originalPrice > item.price && (  // ✅ Ab item defined hai
                                            <span className="line-through text-gray-500">₹{item.originalPrice}</span>
                                        )}

                                        {/* Discounted price */}
                                        <span className="text-green-600 font-bold text-xl">₹{item.price}</span>

                                        {/* Discount percentage */}
                                        {item.discount && (
                                            <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-sm">
                                                {item.discount}% OFF
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-6 rounded-xl shadow-md sticky top-4">
                            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between">
                                    <span>Subtotal:</span>
                                    <span className="font-semibold">₹{totalPrice.toFixed(0)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Shipping:</span>
                                    <span className="text-green-600 font-semibold">FREE</span>
                                </div>
                                <hr />
                                <div className="flex justify-between text-2xl font-bold">
                                    <span>Total:</span>
                                    <span className="text-blue-600">₹{totalPrice.toFixed(0)}</span>
                                </div>
                            </div>

                            <button className="w-full bg-blue-600 text-white py-4 rounded-lg font-bold hover:bg-blue-700 mb-3">
                                Proceed to Checkout
                            </button>

                            <button
                                onClick={() => navigate('/')}
                                className="w-full border border-gray-300 py-3 rounded-lg font-semibold hover:bg-gray-50"
                            >
                                Continue Shopping
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CartPage