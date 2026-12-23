import { useParams } from 'react-router-dom'
import productData from './data/data';
import { useEffect, useState } from 'react'

function productDetail() {
    const { id } = useParams();
    const product = productData.find((n) => n.id === Number(id));

   

    if(!product) return <p>product  not found 404page</p>

  return (
     <div className="mobile-detail" style={{ display: "flex", gap: "20px", justifyContent: "space-between", padding: "20px", maxWidth: "600px", margin: "0 auto", backgroundColor: "#f9f9f9", borderRadius: "8px", boxShadow: "0 2px 4px rgba(106, 71, 71, 0.1)" }}>
       <div>
        <img alt={product.image} src={product.image} style={{ width: "100%", borderRadius: "8px", marginTop: "20px" }} />
        </div>
      
      
      <div>
        <h2>{product.name}</h2>
		   < p><strong>Price:</strong> ₹{product.price}</p>
		    <p><strong>description</strong> {product.description}</p>
		    {/* <p><strong>Storage:</strong> {product.storage}</p>
		    <p><strong>Battery:</strong> {product.battery}</p>
		    <p><strong>Camera:</strong> {product.camera}</p>
        <p><strong>Description:</strong> {product.description}</p> */}
     </div>   
     
	</div>
  )
}

export default  productDetail;