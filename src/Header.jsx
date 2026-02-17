import React from "react";
import AddToCart from "./AddToCart";
import { Link } from "react-router-dom";

function Header() {
  const styles = {
    navbar: {
      display: "flex",
      marginBottom: "20px",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "15px 40px",
      backgroundColor: "#1e1e2f",
      color: "white",
    },
    logo: {
      fontSize: "22px",
      fontWeight: "bold",
      letterSpacing: "1px",
    },
    navLinks: {
      display: "flex",
      gap: "20px",
    },
    link: {
      textDecoration: "none",
      color: "white",
      fontSize: "16px",
    },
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
    <header style={styles.navbar}>
      <div style={styles.logo}>ShopMate</div>

      <nav style={styles.navLinks}>
        <Link to="/" style={styles.link}>
          Home
        </Link>
      </nav>
      <AddToCart />
    </header>
  );
}

export default Header;
