import React from 'react'
import "./about.css"

 function About() {
  return (
    <div className="about">
      <h1> About Us </h1>
      

      <p>
        Welcome to <strong>Shopstic</strong>, your trusted online shopping
        destination for quality products at affordable prices. We are committed
        to providing our customers with a simple, secure, and enjoyable shopping
        experience.
      </p>

      <h2>Our Mission</h2>
      <p>
        Our mission is to make online shopping easy and convenient by offering
        high-quality products, fast delivery, and excellent customer service.
      </p>
      <div className="about-cards">
      <div className="about-card">  
      <h2>What We Offer</h2>
      <ul>
        <li>✔ Fashion & Clothing</li>
        <li>✔ Electronics & Accessories</li>
        <li>✔ Home & Kitchen Products</li>
        <li>✔ Footwear & Lifestyle Items</li>
        <li>✔ Affordable Prices & Great Deals</li>
      </ul>
      </div>

      <div className="about-card">
      <h2>Why Choose Us?</h2>
      <ul>
        <li>✔ High Quality Products</li>
        <li>✔ Secure Online Shopping</li>
        <li>✔ Fast Delivery</li>
        <li>✔ Easy Return Policy</li>
        <li>✔ 24/7 Customer Support</li>
      </ul>
      </div>
      </div>

     
      </div>
  )
}

export default About