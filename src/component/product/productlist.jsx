import React from 'react';

import ProductCard from './product';
import productData from './data/data';

function ProductList() {
  return (
    <div>
      {productData.map((item) => (
        <ProductCard key={item.id} product={item} />
      ))}
    </div>
  );
}

export default ProductList;