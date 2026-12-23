import React from 'react';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useState,useEffect,useRef } from "react";
import './header.css';
import productData from './product/data/data';
import Home from './pages/home';
import About from './pages/about';
// import FavoritePage from './product/favorite';
import FavoritePage from './product/favoritepage';
import { useAuth } from './context/authcontext';
import Login from './pages/login';
import Register from './pages/register';
import CartPage from './product/cartpage';
import ProductDetail from './product/detail';
import { FavoriteProvider } from './context/favoritecontext';
import { CartProvider } from './context/cartcontext';
import logo from '../assets/logo.jpg';  
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import Button from '@mui/material/Button';

import PermIdentityIcon from '@mui/icons-material/PermIdentity';
import LocationPinIcon from '@mui/icons-material/LocationPin';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';
import Nav from './nav';
import { useFavorite } from './context/favoritecontext';


function Header() {
  const { user, logout } = useAuth();
  const handleLogout = () => {
    logout();
    setIsOpenDropdown(false);
  }


  const [isOpenDropdown, setIsOpenDropdown] = useState(false);

  // const[products,setProducts] = useState([]);
  const [products, setProducts] = useState(productData);
  const [isSearching,setIsSearching]=useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const inputRef =useRef()

  
  const handleSearch = (e) => {
    e.preventDefault();

    const query = inputRef.current.value.trim().toLowerCase();

    if (query === "") {
        setProducts(productData);
        setIsSearching(false);
        return;
    }

    const filteredProducts = productData.filter((product) =>
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );

    setProducts(filteredProducts);
    setIsSearching(true);
};

  const handleCategory = (category) => {
    setSelectedCategory(category);
    if (category === 'All') {
      setProducts(productData);
      setIsSearching(false);
      return;
    }

    const filteredProducts = productData.filter((product) =>
      product.category.toLowerCase() === category.toLowerCase()
    );
    setProducts(filteredProducts);
    setIsSearching(true);
  };


  return (
  <> 
  <BrowserRouter>

     <header>
      <div className="container-fluid">
        <div className="row">
          <div className="col-sm-2">
            <img src={logo} alt="Logo" />   
          </div>

          <div className='col-sm-5'>
            
            <div className="headerSearch d-flex align-items-center col-sm-11">
               {/* <div className='selectDrop'>
                <select>
                  <option value="all">All Categories</option>
                  <option value="electronics">Electronics</option>
                  <option value="fashion">Fashion</option>
                  <option value="home">Home & Garden</option>
                  <option value="beauty">Beauty & Health</option>
                </select>
            </div>  */}
            <div className='search'>
              <form onSubmit={handleSearch}>
              <input ref={inputRef} placeholder='Search for products' />
              <button type="submit">Search</button>
                </form>
            </div>

          </div>
            
          
        </div>

        <div className='col-sm-5 d-flex justify-content-end align-items-center gap-5'>
               {!user &&(<div className='signin'>
                <Link to="/register">
                <Button style={{ color: "black", fontSize: "16px", height: "40px",background: "lightgreen",paddingTop :"7px",paddingLeft: "5px"}}><ShoppingCartOutlinedIcon /> sign in</Button>
                </Link>
                </div>)}
              { user &&(
                <>
              <div className='cart'>
                <Link to="/cart">
                <Button style={{ color: "black", fontSize: "16px", height: "40px",background: "lightgreen",paddingTop :"7px",paddingLeft: "5px"}}><ShoppingCartOutlinedIcon /> Cart</Button>
                </Link>
                </div>
              {/* </div> */}
              {/* <div> */}
              <div className="fevorite">
              <Link to="/favorite">  
              <Button  style={{ color: "black", fontSize: "16px", height: "40px",background: "lightgreen",paddingTop :"7px",paddingLeft: "5px"}}><FavoriteBorderIcon /> Favorite</Button>
              </Link>
              </div>
               {/* </div> */}

               {/* <div> */}
               <div className='account'onClick={() => setIsOpenDropdown(!isOpenDropdown)}><Button style={{ color: "black", fontSize: "16px", height: "40px",background: "lightgreen",paddingTop :"7px",paddingLeft: "5px"}}><PermIdentityIcon /> Account</Button>

               {isOpenDropdown && (
               <ul className='accountDropdown'>
                  <li><Button className='align-item-center' style={{ color: "rgba(0,0,0,0.5)", fontSize: "12px" }}> <PermIdentityIcon/> my Account</Button></li>
                  <li><Link to="/favorite"><Button style={{ color: "rgba(0,0,0,0.5)", fontSize: "12px" }} > <FavoriteBorderIcon/> my Favorite</Button></Link></li>
                <li><Button style={{ color: "rgba(0,0,0,0.5)", fontSize: "12px" }} onClick={handleLogout}>
                    sign out
                  </Button></li>
              
                </ul> )}       
                </div>
                {/* </div> */}
             </> )}  
      </div>
      </div>
      </div>
  </header>

    <Nav onCategorySelect={handleCategory} />
      
          <CartProvider>
         <FavoriteProvider>

        <Routes>
         <Route path="/" element={<Home products={products} isSearching={isSearching} selectedCategory={selectedCategory}  />} />
           <Route path="/about" element={<About />} /> 
          <Route path="/products/:id" element={<ProductDetail />} /> 
           <Route path="/favorite" element={<FavoritePage />} />
           <Route path="/login" element={<Login/>}/>
           <Route path="/register" element={<Register/>}/>
           <Route path="/cart" element={<CartPage/>}/>
        </Routes>
         </FavoriteProvider> 
         </CartProvider>
   </BrowserRouter> 
   
    </>
  )
} 

export default Header;


