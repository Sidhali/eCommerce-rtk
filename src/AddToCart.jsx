import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function AddToCart() {
  const cartselector = useSelector((state) => state.cart.items);
  console.log(cartselector.length);

  const styles = {
    cart: {
      position: "relative",
      cursor: "pointer",
    },
    cartIcon: {
      width: "28px",
      height: "28px",
    },
    cartCount: {
      position: "absolute",
      top: "-8px",
      right: "-10px",
      backgroundColor: "red",
      color: "white",
      fontSize: "12px",
      fontWeight: "bold",
      padding: "3px 6px",
      borderRadius: "50%",
    },
  };

  return (
    <div style={styles.cart}>
      <Link to="/cart">
        <img
          src="https://img.icons8.com/?size=100&id=ii6Lr4KivOiE&format=png&color=FFFFFF"
          alt="Cart"
          style={styles.cartIcon}
        />
        <span style={styles.cartCount}>
          {cartselector.length ? cartselector.length : 0}
        </span>
      </Link>
    </div>
  );
}

export default AddToCart;
