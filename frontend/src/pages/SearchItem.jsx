import { useState } from "react";
import api from "../services/api";


function SearchItem() {

  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);



  const searchItem = async () => {

    try {

      const response = await api.get("/matches/");

      const filtered = response.data.filter((item) =>
        item.lost_item
          .toLowerCase()
          .includes(search.toLowerCase())
        ||
        item.found_item
          .toLowerCase()
          .includes(search.toLowerCase())
      );


      setResults(filtered);


    } catch(error) {

      console.log(error);

    }

  };



  return (

    <div className="container">

      <h2>Search Item</h2>


      <input
        type="text"
        placeholder="Enter item name..."
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
      />


      <button onClick={searchItem}>
        Search
      </button>



      {
        results.length === 0 ?

        (
          <p>No Items Found</p>
        )

        :

        (

          results.map((item,index)=>(

            <div 
              className="card"
              key={index}
            >

              <h3>
                Match Found
              </h3>


              <p>
                Lost Item: {item.lost_item}
              </p>


              <p>
                Found Item: {item.found_item}
              </p>


              <p>
                Category: {item.category}
              </p>


              <p>
                Similarity: {item.similarity}%
              </p>


            </div>

          ))

        )

      }


    </div>

  );

}


export default SearchItem;