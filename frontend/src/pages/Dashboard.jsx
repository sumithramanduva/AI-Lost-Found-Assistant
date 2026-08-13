import { useEffect, useState } from "react";
import api from "../services/api";


function Dashboard() {

  const [lostCount, setLostCount] = useState(0);
  const [foundCount, setFoundCount] = useState(0);
  const [matchCount, setMatchCount] = useState(0);


  useEffect(() => {

    loadDashboard();

  }, []);



  const loadDashboard = async () => {

    try {

      const lostResponse = await api.get("/lost-items/");
      const foundResponse = await api.get("/found-items/");
      const matchResponse = await api.get("/matches/");


      setLostCount(lostResponse.data.length);

      setFoundCount(foundResponse.data.length);

      setMatchCount(matchResponse.data.length);


    } catch(error) {

      console.log(error);

    }

  };



  return (

    <div className="container">

      <h2>
        Dashboard
      </h2>


      <div className="card">

        <h3>
          Lost Items
        </h3>

        <p>
          {lostCount}
        </p>

      </div>



      <div className="card">

        <h3>
          Found Items
        </h3>

        <p>
          {foundCount}
        </p>

      </div>



      <div className="card">

        <h3>
          AI Matches
        </h3>

        <p>
          {matchCount}
        </p>

      </div>



    </div>

  );

}


export default Dashboard;