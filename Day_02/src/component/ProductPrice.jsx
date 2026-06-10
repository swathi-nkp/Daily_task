import { useState } from "react";

const ProductPriceCalculator = () => {
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [total, setTotal] = useState(null);

  const calculateTotal = () => {
    setTotal(price * quantity);
  };

  return (
    <div>
      <h2>Product Price Calculator</h2>

      <input type="text" placeholder="Product Name" value={productName} onChange={(e) => setProductName(e.target.value)}/>
      <br />
      <br />

      <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)}/>
      <br />
      <br />

      <input type="number" placeholder="Quantity" value={quantity} onChange={(e) => setQuantity(e.target.value)}/>
      <br />
      <br />

      <button onClick={calculateTotal}>Calculate</button>

      {total !== null && (
        <div>
          <h3>Total Amount: {total}</h3>
          {total > 5000 && <p>Discount Eligible</p>}
        </div>
      )}
    </div>
  );
};

export default ProductPriceCalculator;