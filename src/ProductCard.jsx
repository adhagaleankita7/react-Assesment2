import React, { Component } from "react";

class ProductCard extends Component {
  getEmoji(category) {
    switch (category) {
      case "Phones":
        return "📱";
      case "Shoes":
        return "👟";
      case "Watches":
        return "⌚";
      case "Clothes":
        return "👕";
      default:
        return "🛍️";
    }
  }

  render() {
    const { name, price, category, image } = this.props.product;

    return (
      <div className="card">
        <img src={image} alt={name} className="img" />

        <h3>
          {this.getEmoji(category)} {name}
        </h3>

        <p className="price">₹{price}</p>
        <p className="category">{category}</p>

        <button className="buy-btn">Buy Now</button>
      </div>
    );
  }
}

export default ProductCard;
