import {useCart} from "../context/cartcontext";
import "./cart.css"

function Cart(){
    const {cartItems , removeFromCart}=useCart();

    return(
        <>
        <div className="cart">
            <h1>Cart products</h1>
            {cartItems.length===0 ?(
                <p>No cart product added yet.</p>
            ):(
                <div className="table-container">
                    <table className=" cart-table">
                        <thead>
                            <tr>
                                <th>Image</th>
                                <th>product Name</th>
                                <th>Price</th>
                                <th>Quantity</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cartItems.map((product)=>(
                                <tr key={product.id}>
                                    <td><img src={product.image} alt={product.name}/></td>
                                    <td>{product.name}</td>
                                    <td>{product.price}</td>
                                    <td>{product.quantity}</td>
                                    <td>
                                        <button className="remove-btn" onClick={()=> removeFromCart(product.id)}>Remove</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
        </>
    )
}

export default Cart;