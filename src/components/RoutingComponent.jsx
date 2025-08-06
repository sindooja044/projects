import React from "react";
import { BrowserRouter, Link, Routes, Route } from "react-router-dom";

const RoutingComponent = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/hero2" element={<h1>Hero</h1>}/>
          <Route path="/contact2" element={<h1>Contact</h1>}/>
          <Route path="/home3" element={<h1>Home</h1>}/>
        </Routes>
       <div>
            <Link to="/hero2">Hero1</Link> <br/>
            <Link to="/contact2">Contact2</Link> <br/>
            <Link to="/home3">Home3</Link>  <br/>
            </div>
      </BrowserRouter>
      
    </div>
  );
};

export default RoutingComponent;
