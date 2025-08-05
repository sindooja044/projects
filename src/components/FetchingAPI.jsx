import React, { useEffect, useState} from 'react';

const FetchingAPI = () => {
    const [datas,setData]=useState([]);
  
  useEffect(() => {
    // Define async function inside useEffect
    const fetchUsers = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await response.json();
        console.log(data);
        setData(data) // Set the data in state
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchUsers(); // Call the async function
  }, []); // Empty dependency array => runs once on mount

  return (
    <div>
      <p>{datas[0].name}</p>
       <p>{datas[0].username}</p>
    </div>
  );
};

export default FetchingAPI;
