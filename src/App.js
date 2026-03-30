import axios from "axios";
import { useState } from "react";

function App() {

  const [productName, setProductName] = useState("");
  const [purchaseDate, setPurchaseDate] = useState("");
  const [warranty, setWarranty] = useState("");

  const [claimId, setClaimId] = useState("");
  const [statusResult, setStatusResult] = useState("");

  // 🔹 POST
  const handleSubmit = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:8000/products", {
        product_name: productName,
        purchase_date: purchaseDate,
        warranty_period: parseInt(warranty)
      });

      alert("Product added");
      console.log(res.data);

      setProductName("");
      setPurchaseDate("");
      setWarranty("");

    } catch (err) {
      console.error(err);
      alert("Error adding product");
    }
  };

  // 🔹 PATCH
  const handleClaim = async () => {
    try { const res = await axios.patch(
        `http://127.0.0.1:8000/claim/${claimId}`,
        { status: "Claimed" }
      );

      alert("Claim Updated");
      console.log(res.data);

    } catch (err) {
      console.error(err);
      alert("Error updating claim");
    }
  };

  // 🔹 GET
  const handleGetStatus = async () => {
    try {
      const res = await axios.get(
        `http://127.0.0.1:8000/claim/${claimId}`
      );

      setStatusResult(res.data.status);

    } catch (err) {
      console.error(err);
      alert("Error fetching status");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Warranty Tracker</h1>

      {/* Add Product */}
      <h2>Add Product</h2>

      <input
        value={productName}
        placeholder="Product Name"
        onChange={(e) => setProductName(e.target.value)}
      />
      <br /><br />

      <input
        value={purchaseDate}
        placeholder="Purchase Date"
        onChange={(e) => setPurchaseDate(e.target.value)}
      />
      <br /><br />

      <input
        value={warranty}
        placeholder="Warranty"
        onChange={(e) => setWarranty(e.target.value)}
      />
      <br /><br />

      <button onClick={handleSubmit}>Submit</button>

      <hr />

      {/* Claim Section */}
      <h2>Claim Product</h2>

      <input
        value={claimId}
        placeholder="Enter Product ID"
        onChange={(e) => setClaimId(e.target.value)}
      />
      <br /><br />

      <button onClick={handleClaim}>Claim</button>
      <br /><br />

      <button onClick={handleGetStatus}>Check Status</button>

      <h3>Status: {statusResult}</h3>
    </div>
  );
}

export default App;