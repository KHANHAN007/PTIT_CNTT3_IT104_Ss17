import React, { useState } from "react";

function Ex02() {
  const [product, setProduct] = useState({
    id: 1,
    name: "sp1",
    price: 1500,
    quantity: 5,
  });
    return <div>
        <h2>Thông tin sản phẩm</h2>
        <ul>
            <li>ID: {product.id}</li>
            <li>Tên: {product.name}</li>
            <li>Giá: {product.price}</li>
            <li>Số lượng: {product.quantity}</li>
        </ul>
  </div>;
}

export default Ex02;
