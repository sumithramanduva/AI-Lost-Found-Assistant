import { useEffect, useState } from "react";
import api from "../services/api";

function LostItems() {

  const [lostItems, setLostItems] = useState([]);

  useEffect(() => {
    getLostItems();
  }, []);


  const getLostItems = async () => {
    try {

      const response = await api.get("/lost-items/");

      setLostItems(response.data);

    } catch(error) {

      console.log(error);

    }
  };


  return (
    <div className="container">

      <h2>Lost Items</h2>

      {
        lostItems.length === 0 ? (

          <p>No Lost Items Found</p>

        ) : (

          lostItems.map((item) => (

            <div key={item.id} className="card">

              <h3>{item.item_name}</h3>

              <p>
                Category: {item.category}
              </p>

              <p>
                Description: {item.description}
              </p>

              <p>
                Lost Location: {item.location}
              </p>

              <p>
                Date: {item.date_lost}</p>

            </div>

          ))

        )
      }

    </div>
  );
}

export default LostItems;