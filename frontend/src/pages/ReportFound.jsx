import { useEffect, useState } from "react";
import api from "../services/api";

function FoundItems() {

  const [foundItems, setFoundItems] = useState([]);

  useEffect(() => {
    getFoundItems();
  }, []);


  const getFoundItems = async () => {

    try {

      const response = await api.get("/found-items/");

      setFoundItems(response.data);

    } catch(error) {

      console.log(error);

    }

  };


  return (

    <div className="container">

      <h2>Found Items</h2>

      {
        foundItems.length === 0 ? (
          <p>No Found Items Available</p>
        )
        :
        (
          foundItems.map((item)=>(
            
            <div key={item.id} className="card">

              <h3>{item.item_name}</h3>

              <p>
                Category: {item.category}
              </p>

              <p>
                Description: {item.description}
              </p>

              <p>
                Found Location: {item.location}
              </p>


            </div>

          ))
        )
      }

    </div>

  );

}


export default FoundItems;