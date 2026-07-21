
import React, { useState } from 'react';

// import CategoryList from "../components/Category/CategoryList";
import CategoryList from "../components/Category/CategoryList";
// import MainLayout from "../components/Layout/MainLayout";
// import Slider from "../components/Slider";
import HeroSection from "../components/HeroSection.jsx";
import InfoBanner from "../components/InfoBanner";
import ProductSection from "../components/Product/ProductSection";
import products from '../Data_/product.js'
import All_product from "../components/Product/All_product.jsx";
import { useCart } from "../context/CartContext.jsx";
// import SearchBar from "../components/SearchBar.jsx";
import { useSearch } from '../context/SearchContext.jsx';

const Home = () => {
  const {searchQuery,setSearchQuery}=useSearch();
  // const [searchQuery, setSearchQuery] = useState("")
  const { addToCart } = useCart();

  return (
    <>
      {/* <SearchBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}

      /> */}
      <InfoBanner />
      <CategoryList />
      {/* //<Slider /> */}
      <HeroSection />
      <All_product products={products.slice(2, 6)} addToCart={addToCart} />
      {/* <All_product products={products.slice(4, 8)} addToCart={addToCart} /> */}

      <ProductSection
        title="Deals of the Day"
        products={products.slice(0, 4)}
        searchQuery={setSearchQuery}
      />
      {/* <ProductSection
          title="New Arrivals"
          products={products.slice(4, 8)}
        /> */}
      <ProductSection
        title="Just For You"
        products={products.filter(p => p.bestSeller)}
      />

      <ProductSection
        title="Top deals"
        products={products.slice(10, 15)}
      />



    </>
  );
};

export default Home;
