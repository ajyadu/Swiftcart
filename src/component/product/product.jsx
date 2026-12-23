import React from 'react'
import './product.css'
import { Link,useNavigate } from 'react-router-dom'
import { FavoriteProvider } from '../context/favoritecontext';
import { CartProvider } from '../context/cartcontext';
import { useFavorite } from '../context/favoritecontext';
import { useAuth } from '../context/authcontext';
import productDetail from './detail';
import Button from '@mui/material/Button';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { useCart } from '../context/cartcontext';
// import  productData  from './data/data';
// import ProductList from './productlist';




  function ProductCard({ product}) {

  const { addToFavorites } = useFavorite();
  const {addToCart}=useCart();
  const {user}= useAuth();
  const navigate =useNavigate(); 

  const handleAddTOCart =()=>{
    if(!user){
      navigate("/login")
      return;
    }
    addToCart(product);
  };

  const handleAddToFavorite=()=>{
    if(!user){
      navigate("/login")
      return;
    }
    addToFavorites(product);
  };

  
  return (
    <div className="card">
      <img src={product.image} alt={product.name} />
      <h2>{product.name}</h2>
     
      <div className="price-fevorite">
      <p>₹{product.price}</p>
      <Button className="fevorite" onClick={handleAddToFavorite}  style={{ color: "black", fontSize: "11px", height: "35px",background: "lightgreen",paddingTop :"7px",paddingLeft: "5px"}} > <FavoriteBorderIcon />Favorite</Button>
      </div>
      
      <div className="btnContainer">
        <Button className="fevorite" onClick={handleAddTOCart} style={{ color: "black", fontSize: "11px", height: "35px",background: "lightgreen",paddingTop :"7px",paddingLeft: "5px"}} >Add to Cart</Button>
        <Link to={`/products/${product.id}`}>
          <Button className="fevorite" style={{ color: "black", fontSize: "11px", height: "35px",background: "lightgreen",paddingTop :"7px",paddingLeft: "5px"}} >View Details</Button>
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;





