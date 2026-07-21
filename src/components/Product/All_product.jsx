
import React, { useState } from 'react'
import '../../css/All_product.css'
import { ShoppingCart, Eye, Heart, Star } from "lucide-react";
import { useWishlist } from '../../context/WishlistContext'
const All_product = ({ products = [], addToCart }) => {

    const [selectedImage, setSelectedImage] = useState(null);

    const calculateDiscountPrice = (price, discount) => {
        return Math.round(price - (price * discount) / 100)
    }
    const { wishlist, toggleWishlist } = useWishlist();

    // const BuyNow = (id) => {
    //     const product = products.find(p => p.id === id)
    //     if (!product) return;
    //     console.log(BuyNow)
    //     alert(`You bought ${product.name} for ${product.price}`)
    // }

    const handleBuyNow = (e, item) => {

        e.preventDefault();
        console.log("Buy now:", item);
    };


    return (
        <div className="topDeals">
            <h1 className="topDeals-title">Interesting Finds</h1>

            <div className="topDeals-container">

                {products.map((item) => {

                    const finalPrice = calculateDiscountPrice(item.price, item.discount)
                    const isLiked = wishlist.some((wishlist) => wishlist.id === item.id);

                    return (
                        <div key={item.id} className="deal-card">

                            {item.discount > 0 && (
                                <span className="discount-badge">
                                    {item.discount}% OFF
                                </span>
                            )}

                            <div className="deal-img">

                                <img src={item.image} alt={item.name}
                                    onClick={(e) => setSelectedImage(e.target.src)}

                                />
                            </div>

                            <div className="deal-content">

                                <p className="deal-name">{item.name}</p>

                                {item.description && (
                                    <p className="deal-desc">
                                        {item.description.substring(0, 60)}...
                                    </p>
                                )}
                                <button
                                    onClick={() => toggleWishlist(item)}

                                    className="absolute top-3 right-3 z-10 bg-white p-2 rounded-full shadow-md hover:scale-110 transition-transform duration-200"

                                >
                                    <Heart

                                        className={`w-5 h-5 ${isLiked ? "fill-red-600 text-red-500" : "text-gray-600"}`}
                                    />
                                </button>
                                <div className="deal-rating">
                                    ⭐ {item.rating} ({item.reviews})
                                </div>

                                <div className="deal-price">
                                    <span className="final-price">
                                        ₹{finalPrice}
                                    </span>

                                    {item.discount > 0 && (
                                        <span className="original-price">
                                            ₹{item.price}
                                        </span>
                                    )}
                                </div>

                                <div className="deal-buttons">

                                    <button

                                        className="cart-btn"
                                        onClick={() => addToCart && addToCart(item)}

                                    >
                                        {/* <ShoppingCart
                                         Add to Cart
                                        /> */}
                                        Add to Cart
                                    </button>
                                    {/* onClick={() => handleBuyNow(products.id)} */}
                                    <button className="buy-btn" onClick={(e) => handleBuyNow(e, item)}>

                                        Buy Now
                                    </button>
                                </div>

                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default All_product