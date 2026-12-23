import React from 'react';
import { useState } from "react";
import {Link} from 'react-router-dom';
import Home from './pages/home';
import About from './pages/about';
import './nav.css';
import Button from '@mui/material/Button';
// import PermIdentityIcon from '@mui/icons-material/PermIdentity';

 function Nav({ onCategorySelect }) {

    const [isOpenDropdown, setIsOpenDropdown] = useState(false);
    const categories = ['Milk product', 'Grocerry', 'Fruites & Vegetables', 'Fashion and Lifestyle', 'Electronics'];
    const handleClick = (category) => {
        onCategorySelect(category);
        setIsOpenDropdown(false); // Close the dropdown after selection
    };
  
    return (
    <>
    <nav className = "navbar">
        {/* <div className ="leftside" onClick={() => setIsOpenDropdown(!isOpenDropdown)}>
            <Button style={{ color: "black", fontSize: "16px", height: "40px",background: "lightgreen",paddingTop :"5px",paddingLeft: "5px"}}> all categories </Button>
                
                {isOpenDropdown && (
                <ul className='  itemDropdown'>
                                  <li><Button className='align-item-center' style={{ color: "rgba(0,0,0,0.5)", fontSize: "12px" }}>Milk product</Button></li>
                                  <li><Button style={{ color: "rgba(0,0,0,0.5)" , fontSize: "12px" }}> Grocerry</Button></li>
                                  <li><Button style={{ color: "rgba(0,0,0,0.5)", fontSize: "12px" }}>  Fruites & Vegetables</Button></li>
                                  <li><Button style={{ color: "rgba(0,0,0,0.5)", fontSize: "12px" }}>  Fashion and Lifestyle</Button></li>
                                <li><Button style={{ color: "rgba(0,0,0,0.5)", fontSize: "12px" }}>  Electronics </Button></li>
                </ul>
                )}

                

        </div> */}
        <div className="leftside">
          <Button
            onClick={() => setIsOpenDropdown(!isOpenDropdown)}
            style={{
              color: "black",
              fontSize: "16px",
              height: "40px",
              background: "lightgreen"
            }}
          >
            All Categories
          </Button>

          {isOpenDropdown && (
            <ul className="itemDropdown">
              <li>
                <Button onClick={() => handleClick("All")}>
                  All Products
                </Button>
              </li>

              {categories.map((category) => (
                <li key={category}>
                  <Button onClick={() => handleClick(category)}>
                    {category}
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>

        
         <div className="center d-flex align-items-center">

             <Link to="/">Home</Link>
              <Link to="/about">About</Link>

               <h2 style={{ fontSize:'20px', color : "lightgreen"}}>Contact us : 999-784-458-754</h2>
         </div>

    </nav>
      
    </>
  );
}
        

export default Nav;
