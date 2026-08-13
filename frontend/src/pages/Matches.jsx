import { useEffect, useState } from "react";
import api from "../services/api";


function Matches() {

  const [matches, setMatches] = useState([]);


  useEffect(() => {
    getMatches();
  }, []);



  const getMatches = async () => {

    try {

      const response = await api.get("/matches/");

      console.log("Matches Data:", response.data);

      setMatches(response.data);

    } catch(error) {

      console.log("Get Matches Error:", error);

    }

  };



  const deleteLostItem = async (id) => {

    console.log("Deleting Lost Item ID:", id);


    if (!id) {

      alert("Lost item id not found");

      return;

    }


    try {

      const response = await api.delete(
        `/lost-items/${id}`
      );


      console.log(response.data);


      alert("Match deleted successfully");


      getMatches();


    } catch(error) {

      console.log(
        "Delete Error:",
        error.response
      );


      alert(
        error.response?.data?.detail ||
        "Delete failed"
      );

    }

  };



  return (

    <div className="container">

      <h2>AI Matches</h2>


      {
        matches.length === 0 ? (

          <p>No Matches Found</p>

        ) : (


          matches.map((match, index) => (

            <div
              key={index}
              className="card"
            >


              <h3>
                Possible Match Found
              </h3>


              <p>
                Lost Item: {match.lost_item}
              </p>


              <p>
                Found Item: {match.found_item}
              </p>


              <p>
                Category: {match.category}
              </p>


              <p>
                Similarity: {match.similarity}%
              </p>


              <p>
                Status: {match.status}
              </p>



              <button
                onClick={() => {

                  console.log("Selected Match:", match);

                  deleteLostItem(match.lost_id);

                }}
              >

                Delete

              </button>


            </div>

          ))

        )
      }


    </div>

  );

}


export default Matches;