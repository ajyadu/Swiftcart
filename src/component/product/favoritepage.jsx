import react  from 'react'
import Favorite from './Favorite'
import "./favoritepage.css"

function FavoritePage(){
    return(
        <div className="favpage">
            {/* <h2>Favorite Products</h2> */}
            <Favorite />
        </div>
    )
}

export default FavoritePage;