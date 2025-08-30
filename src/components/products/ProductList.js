import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axiosConfig';
import { useLocation } from "react-router-dom";
import { useAuth } from '../authentication/AuthContext';
import "../../styles/ProductList.css"



const ProductList = () => {

    const [products, setProducts] = useState([]);
    const navigate = useNavigate();
    const { logout } = useAuth();
    const location = useLocation();
    
  
    useEffect(() => {
      const fetchAddedProducts = async () => {
        try {
          const response = await api.get('/product/list');
          if(response.status === 200) {
          setProducts(response.data);
          console.log("Fetched data: ", response.data)
          }
          else if(response.status === 401){
            logout();
            console.log("ProductList successful timeout")
          }
        } catch (error) {
          console.error("Error fetching added products:", error);
        }
      };
  
      fetchAddedProducts();
    }, [location]);
  
    const handleAddProduct = () => {
      navigate('/search');
    };
    const handleRemoveProduct = async (product) =>{
      try{
        console.log(product?.id);
        const request = await api.delete(`/product/delete/${product.id}`, product);
        alert("Product removed.");
        console.log(request);
      }
      catch(err){
        console.log("Error deleting a product", err);
      }
    }
  
    return (
  <div className="product-list-wrapper">
    <div className="product-list-header">
      <div className="product-header">
        <h1>Product List</h1>
      </div>
    </div>
  <div className="product-cards-container">
    <div className="product-card add-card" onClick={handleAddProduct}>
    <div className="plus-sign">+</div>
    <div className="add-text">Add Product</div>
  </div>
    {products.map((product, index) => (
      <div className="product-card" key={index}>
        <h2 className="product-name">{product.name}</h2>
        {product.brands && <p><strong>Brand:</strong> {product.brands}</p>}
        <p><strong>Calories:</strong> {product.calories} kcal</p>
        <p><strong>Protein:</strong> {product.protein} g</p>
        <p><strong>Carbohydrates:</strong> {product.carbohydrates} g</p>
        <p><strong>Fat:</strong> {product.fat} g</p>
        <p><strong>Sugar:</strong> {product.sugar} g</p>
        <p><strong>Saturated Fat:</strong> {product.saturatedFat} g</p>
        <p><strong>Added at:</strong> {product.createdAt} </p>
        <button className="remove-btn" onClick={() => handleRemoveProduct(product)}>Remove</button>
      </div>
    ))}
  </div>
    
  </div>
    );
  };
export default ProductList;