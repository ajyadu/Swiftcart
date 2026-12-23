import React from 'react'
import './home.css';
import Hero from './hero';
import FeatureSlide from './feature_slid';
import Banner from './banner';
import ProductCard from '../product/product';
// import  productData  from '../product/data/data';
import Footer from '../footer/footer';


 function Home({ products,isSearching,selectedCategory }) {

  return (
    <>
    {!isSearching &&(
      <>
      <Hero />
      <br></br>
      <FeatureSlide />
      <Banner />
      
      </>

       )}
        <section className="featuredProducts">
         
                  <h2>{selectedCategory !== "All" ? selectedCategory : isSearching ? "Search Result" : "All Products"}</h2>

                <div className="productRow">
                  
                    

                  {/* {productData.map((item) => (
                  <div className="item" key={item.id}>
                   <ProductCard product={item} />
                    </div>
                     ))} */}
                     {products.map((item) => (
                       <div className="item" key={item.id}>
                          <ProductCard product={item} />
                        </div>
                      ))}
             </div>
          

        </section>

        

       <Footer />


    </>

  )
}

export default Home
