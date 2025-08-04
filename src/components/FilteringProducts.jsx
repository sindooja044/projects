import React, { useState } from "react";

const FilteringProducts = () => {
    const [inputValue,setInputValue]=useState("");
  const Products = [
    {
      id: 1,
      name:"Tv",
    },
    {
      id: 2,
      name:"remote",
    },
    {
      id: 3,
      name:"home Theater",
    },
    {
      id: 4,
      name: "Tv",
    },
    {
      id: 5,
      name: "remote",
    },
    {
      id: 6,
      name: "glass",
    },
    {
      id: 7,
      name:"home Theater",
    },
  ];
  // based on input typing
  return <div>
    <input type="search" value={inputValue} placeholder="Enter any name" onChange={(e)=>setInputValue(e.target.value)} /> 
    {Products.filter(item => item.name.includes(inputValue.toLowerCase())).map((item,index)=>(<li key={index}>{item.name}</li>))}
    
  </div>; 
 

};

export default FilteringProducts;
