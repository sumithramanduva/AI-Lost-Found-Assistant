import { useEffect, useState } from "react";
import api from "../services/api";

function Profile() {

  const [user, setUser] = useState(null);

  useEffect(() => {
    getProfile();
  }, []);


  const getProfile = async () => {

    try {

      const token = localStorage.getItem("token");

      console.log("TOKEN:", token);


      const response = await api.get("/users/me", {

        headers: {
          Authorization: `Bearer ${token}`
        }

      });


      console.log("PROFILE:", response.data);

      setUser(response.data);


    } catch(error) {

      console.log("PROFILE ERROR:", error.response);

    }

  };


  return (

    <div className="container">

      <h2>My Profile</h2>


      {
        user ? (

          <div className="card">

            <h3>{user.full_name}</h3>

            <p>
              Email: {user.email}
            </p>

            <p>
              User ID: {user.id}
            </p>


          </div>


        ) : (

          <p>Loading profile...</p>

        )
      }


    </div>

  );

}


export default Profile;