import React, { useState } from 'react'

const CategoryFilterBasedonSelection = () => {
       const [selectedCategory, setSelectedCategory]=useState("All");
      const Products = [
    { id: 1, name: "Laptop", category: "Electronics" },
    { id: 2, name: "Shirt", category: "Clothing" },
    { id: 3, name: "Phone", category: "Electronics" },
    { id: 4, name: "Shoes", category: "Footwear" },
    { id: 5, name: "Jacket", category: "Clothing" },
  ];

   const categories=['All', 'Electronics','Clothing','FootWear']  //buttons
   const FilteredProducts=(Products.filter(item=>selectedCategory==='All' || item.category===selectedCategory))  // get filtered products based on selected state
   return(
      <div>
        <select onChange={(e)=>setSelectedCategory(e.target.value)}>
          {categories.map((item)=>(
            <option key={item} value={item} >{item}
            </option>
        ))}
          </select>   {/*setting state when click button*/}
          {FilteredProducts.map((item, index)=>(<li key={index}> {item.name}-{item.category}</li>))} {/* filtereing procuts based on filtered products*/}
      </div>
      
   )
  };

export default CategoryFilterBasedonSelection
