import React from 'react'
import ProductEmptyState from './ProductEmptyState';
import ProductCard from './ProductCard';

const TaskList = ({filteredProducts, filter}) => {

  if (!filteredProducts || filteredProducts.length === 0){
    return <ProductEmptyState filter={filter}/>
  }

  return (
    <div className='space-y-3'>
      {
        filteredProducts.map((product, index) => (
          <ProductCard
          key={product._id ?? index}
          product = {product}
          index = {index}
          />
        ))
      }
    </div>
  )
}

export default TaskList
