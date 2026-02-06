import RestoCards from "./RestoCards"
import { useEffect, useState } from "react";
import resObj from "..//utils/mockData";
import Shimmer from "./Shimmer";

const Body = () => {

  const [resObj1, setresObj] = useState([]);
  const [filteredrestro, setfilteredrestro] = useState([]);

  const [searchText, setSearchText] = useState("");

  console.log('Body Rendered')

  useEffect(() => {
    fetchData();
  },[]);

  const fetchData = async () => {
    const data = await fetch("https://dummyjson.com/carts");
    const json = await data.json();
    console.log(json);
    //Optional Chaining
    setresObj(json?.carts);
    setfilteredrestro(json?.carts);
  }

  // Conditional Rendering
  // if(resObj1.length ===0) {
  //   return <Shimmer />;
  // }

  // using Ternery Operator
  return resObj1.length ===0 ? 
  ( <Shimmer /> 
  ):  
  (
    <div className="body">
      <div className="filter">
<div className="search">
  <input
    className="search-box"
    type="text"
    value={searchText}
    onChange={(e) => setSearchText(e.target.value)}
    placeholder="Search products..."
  />

  <button
    onClick={() => {
      console.log(searchText);

      const filteredCarts = resObj1.filter((res) =>
        res.products?.some(product =>
          product.title.toLowerCase().includes(searchText.toLowerCase())
        )
      );

      setfilteredrestro(filteredCarts);
    }}
  >
    Search
  </button>
</div>

<button
  className="filter-btn"
  onClick={() => {
    const filteredList = resObj1.filter(res =>
      res.products.some(product => product.price > 1000)
    );
    setresObj(filteredList);
  }}
>
  Top Rated Restaurant
</button>
      </div>

      <div className="res-container">
        {filteredrestro.map((restro) => (
          <RestoCards key={restro.id} resData={restro} />
        ))}
      </div>
    </div>
  );
};

export default Body;