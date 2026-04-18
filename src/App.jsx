import React, { Component } from "react";
import ProductCard from "./ProductCard";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      selectedCategory: "All",
      products: [
        {
          id: 1,
          name: "iPhone 14",
          price: 80000,
          category: "Phones",
          image: "https://m.media-amazon.com/images/I/61bK6PMOC3L._SX679_.jpg",
        },
        {
          id: 2,
          name: "Samsung Galaxy",
          price: 60000,
          category: "Phones",
          image: "https://m.media-amazon.com/images/I/71TPda7cwUL._SX679_.jpg",
        },
        {
          id: 3,
          name: "Nike Shoes",
          price: 5000,
          category: "Shoes",
          image: "https://m.media-amazon.com/images/I/61utX8kBDlL._SY695_.jpg",
        },
        {
          id: 4,
          name: "Adidas Sneakers",
          price: 4500,
          category: "Shoes",
          image:
            "https://img.tatacliq.com/images/i11/437Wx649H/MP000000006915881_437Wx649H_202306230424351.jpeg",
        },
        {
          id: 5,
          name: "Rolex Watch",
          price: 150000,
          category: "Watches",
          image:
            "https://m.media-amazon.com/images/I/71fpLZryrjL._AC_UF1000,1000_QL80_.jpg",
        },
        {
          id: 6,
          name: "Casio Watch",
          price: 3000,
          category: "Watches",
          image: "https://m.media-amazon.com/images/I/61ybeKQto8L._SX679_.jpg",
        },
        {
          id: 7,
          name: "T-Shirt",
          price: 1000,
          category: "Clothes",
          image:
            "https://media-ea.landmarkshops.in/cdn-cgi/image/h=739,w=499,q=85,fit=cover/max-new/1000016568500-Beige-ECRU-1000016568500_01-2100.jpg",
        },
        {
          id: 8,
          name: "Jeans",
          price: 2000,
          category: "Clothes",
          image:
            "https://images-cdn.ubuy.co.in/634d0a5e070a5203b1692fd4-women-39-s-high-waist-baggy-jeans.jpg",
        },
        {
          id: 9,
          name: "MacBook Air M2",
          price: 120000,
          category: "Phones",
          image: "https://m.media-amazon.com/images/I/71jG+e7roXL._SX679_.jpg",
        },
        {
          id: 10,
          name: "Gaming Headphones",
          price: 2500,
          category: "Phones",
          image: "https://m.media-amazon.com/images/I/61CGHv6kmWL._SX679_.jpg",
        },
        {
          id: 11,
          name: "Puma Running Shoes",
          price: 4000,
          category: "Shoes",
          image:
            "https://assets.ajio.com/medias/sys_master/root/20240104/URRb/6596c796afa4cf41f50320db/-473Wx593H-469566613-blue-MODEL.jpg",
        },
        {
          id: 12,
          name: "Formal Leather Shoes",
          price: 3500,
          category: "Shoes",
          image:
            "https://egoss.in/cdn/shop/files/DSC_1630_3.jpg?v=1753878869&width=1950",
        },
        {
          id: 13,
          name: "Apple Watch",
          price: 45000,
          category: "Watches",
          image: "https://m.media-amazon.com/images/I/71Swqqe7XAL._SX679_.jpg",
        },
        {
          id: 14,
          name: "Smart Fitness Band",
          price: 2000,
          category: "Watches",
          image: "https://m.media-amazon.com/images/I/61ZjlBOp+rL._SX679_.jpg",
        },
        {
          id: 15,
          name: "Hoodie Jacket",
          price: 1800,
          category: "Clothes",
          image:
            "https://i5.walmartimages.com/asr/565ce8a3-ed4f-4a52-bc3c-d8aa59c1e901.94562b16f925db6d40dcd8c14f71a8a9.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF",
        },
        {
          id: 16,
          name: "Casual Shirt",
          price: 1200,
          category: "Clothes",
          image:
            "https://images.meesho.com/images/products/450956386/3woqs_512.webp?width=512",
        },
        {
          id: 17,
          name: "Bluetooth Speaker",
          price: 2500,
          category: "Electronics",
          image: "https://m.media-amazon.com/images/I/71cQWYVtcBL._SX679_.jpg",
        },
        {
          id: 18,
          name: "Gaming Mouse",
          price: 1200,
          category: "Electronics",
          image: "https://m.media-amazon.com/images/I/61mpMH5TzkL._SX679_.jpg",
        },
        {
          id: 19,
          name: "Sunglasses",
          price: 800,
          category: "Clothes",
          image:
            "https://idee-eyewear.com/cdn/shop/files/IDS3041C3SG_3.jpg?v=1709297880",
        },
        {
          id: 20,
          name: "Backpack",
          price: 1500,
          category: "Clothes",
          image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUTt95y9-aYXA0W86lssyo3fDpbabYdB0Vmg&s",
        },
      ],
    };
  }

  handleCategoryChange = (category) => {
    this.setState({ selectedCategory: category });
  };

  render() {
    const { products, selectedCategory } = this.state;

    const filteredProducts =
      selectedCategory === "All"
        ? products
        : products.filter((p) => p.category === selectedCategory);

    const categories = ["All", "Phones", "Shoes", "Watches", "Clothes"];

    return (
      <div className="header">
        🛍️ TrendCart ✨
        <p className="tagline">Find Your Style, Shop Your Way 💫</p>
        <div className="container">
          {/* Buttons */}
          <div className="buttons">
            {categories.map((cat) => (
              <button
                key={cat}
                className={selectedCategory === cat ? "active" : ""}
                onClick={() => this.handleCategoryChange(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Product Count */}
          <h3 className="count">Total Products: {filteredProducts.length}</h3>

          {/* Products */}
          <div className="products">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <h2 className="no-data">🚫 No Products Found</h2>
            )}
          </div>
        </div>
      </div>
    );
  }
}

export default App;
