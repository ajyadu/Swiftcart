import { useFavorite } from "../context/favoritecontext";
import "./favorite.css";

function Favorite(){
    const {favorites , removeFromFavorites} = useFavorite();


    return(
        <>
        
        <div className="favorite">
            <h2>Favorite Products</h2>
            
            {favorites.length === 0 ? (
                <p>No favorite products yet.</p>
            ) : (

                <div className="table-container" >
                <table className="favorite-table">
                    <thead>
                        <tr>
                            <th>Product Name</th>
                            <th>Image</th>
                            <th>Price</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {favorites.map((product) => (
                            <tr key={product.id}>
                                <td >{product.name}</td>
                                <td>
                                    <img src={product.image} alt={product.name} /> 
                                </td>
                                <td>{product.price}</td>

                                <td>
                                    <button className="remove-btn" onClick={() => removeFromFavorites(product.id)}>Remove</button>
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


export default Favorite;