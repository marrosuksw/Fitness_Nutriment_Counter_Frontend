import React, { useState } from 'react'
import "../../styles/SearchBar.css";
import FetchProducts from '../../api/FetchProducts';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axiosConfig';
import { useAuth } from '../authentication/AuthContext';



//Add token-only authorization
const SearchBar = ({ results, setResults }) => {
    const [userQuery, setUserQuery] = useState("");
    const navigate = useNavigate();
    const [quantity, setQuantity] = useState("");
    const [quantityError, setQuantityError] = useState(false);
    const { logout } = useAuth();
    const nutrientLabels = {
    "energy-kcal_100g": "Energy (kcal per 100 g)",
    "carbohydrates_100g": "Carbohydrates (per 100 g)",
    "proteins_100g": "Protein (per 100 g)",
    "fat_100g": "Fat (per 100 g)",
    "sugars_100g": "Sugar (per 100 g)",
    "saturated-fat_100g": "Saturated Fat (per 100 g)",
    };

  
    const handleKeyDown = async (event) => {
      if (event.key === "Enter" && userQuery.trim() !== "") {
        console.log("Fetching products for:", userQuery);
        try {
          const response = await FetchProducts(userQuery, logout);
          const hits = response?.hits || []; // Zakładamy, że `data` to lista produktów
          console.log(hits);
          setResults(hits);
          if(response.hits.length === 0){
            alert('No such product');
          }
        } catch (error) {
          console.error("Search failed:", error);
          setResults([]);
        }
      }
    };
    const handleAddProduct = async  (product) => {
      const parsedQuantity = parseFloat(quantity);
      if (isNaN(parsedQuantity) || parsedQuantity <= 0) {
        setQuantityError(true);
        return;
      }
    
      setQuantityError(false);
    
      // nutriments scaling with grams value
      const scaledProduct = {
        ...product,
        nutriments: {
          ...product.nutriments,
          ["energy-kcal_100g"]: product.nutriments["energy-kcal_100g"] != null
           ? ((product.nutriments["energy-kcal_100g"] * parsedQuantity) / 100) : 0,
          carbohydrates_100g: product.nutriments.carbohydrates_100g != null 
          ? (product.nutriments.carbohydrates_100g * parsedQuantity) / 100 : 0,
          proteins_100g: product.nutriments.proteins_100g 
          ? (product.nutriments.proteins_100g * parsedQuantity) / 100 : 0,
          fat_100g: product.nutriments.fat_100g 
          ? (product.nutriments.fat_100g * parsedQuantity) / 100 : 0,
          sugars_100g: product.nutriments.sugars_100g
          ? (product.nutriments.sugars_100g * parsedQuantity) /100 : 0,
          ["saturated-fat_100g"]: product.nutriments["saturated-fat_100g"]
          ? (product.nutriments["saturated-fat_100g"] * parsedQuantity) /100 : 0
        },
        quantity: parsedQuantity
      };
      try{
        const request = await api.post("product/add", scaledProduct);
        console.log(request);
        console.log(request.status);
        navigate("/products")
      }
      catch (err){
        console.log("Something went wrong.", err);
        alert('Product addition went wrong!');
      }
    }
    return (
      <div className="search-container">
        <h1>Search for a product</h1>
        <h6>Mind the search constraint: only six queries in one minute</h6>
        <input
          type="text"
          className="search-bar"
          placeholder="Search for a product..."
          value={userQuery}
          onChange={(e) => setUserQuery(e.target.value)}
          onKeyDown={handleKeyDown}
        />
          <label htmlFor="quantity"></label>
            <input
            type="text"
            id="quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className={quantityError ? "error" : ""}
            placeholder="Enter quantity in grams, e.g. 150"
           />
      {quantityError && <p className="error-message">Enter valid quantity (number)</p>}
        {results.length === 0 ? (
    <p>No products found.</p>
  ) : (
          <ul>
        {results.map((product, index) => (
          <li key={index}>
            {product.product_name}
            {product.brands && <div>Brand: {product.brands[0]}</div>}
            {product.nutriments ? (
                        <ul style={{ marginTop: '0.5rem', paddingLeft: '1.5rem' }}>
                        {Object.entries(product.nutriments).map(([key, value], i) => {
                          const label = nutrientLabels[key] || key;
                          return (
                            <li key={i}>
                              {label}: {value}
                            </li>
                          );
                        })}
                        </ul>
                    ) : (
                        <span><em>No nutrition info available.</em></span>
                    )}
            <button onClick={() => handleAddProduct(product)}>Add</button>
          </li>
        ))}
      </ul>)}
      </div>
    );
  };
  export default SearchBar;