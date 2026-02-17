import React, { useEffect } from "react";
import { fetchProducts } from "./redux/productSlice";
import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "./redux/slice";
import "./App.css";

function Product() {
  const dispatch = useDispatch();
  const productSelector = useSelector((state) => state.products.items);
  console.log(productSelector);

  const cartselector = useSelector((state) => state.cart.items);
  console.log(cartselector);
  useEffect(() => {
    dispatch(fetchProducts());
  }, []);
  return (
    <div className="grid">
      {productSelector.length &&
        productSelector.map((item) => {
          console.log(item);
          return (
            <div key={item.id} className="card">
              <img src={item.thumbnail} />
              <div className="content">
                <div className="title">{item.title}</div>
                <div className="brand">{item.brand}</div>
                <div className="price">{item.price}</div>
                <div className="rating">{item.rating}</div>
                {cartselector?.find((cartItem) => cartItem.id === item.id) ? (
                  <button
                    onClick={() => dispatch(removeItem(item))}
                    className="button remove-button"
                  >
                    Remove from cart
                  </button>
                ) : (
                  <button
                    onClick={() => dispatch(addItem(item))}
                    className="button"
                  >
                    Add to cart
                  </button>
                )}
              </div>
            </div>
          );
        })}
    </div>
  );
}

export default Product;
