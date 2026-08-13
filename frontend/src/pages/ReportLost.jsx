import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function ReportLost() {

  const navigate = useNavigate();

  const [itemName, setItemName] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [dateLost, setDateLost] = useState("");
  const [image, setImage] = useState(null);


  const handleSubmit = async (e) => {

    e.preventDefault();

    const formData = new FormData();

    formData.append("item_name", itemName);
    formData.append("category", category);
    formData.append("description", description);
    formData.append("date_lost", dateLost);
    formData.append("location", location);
    formData.append("image", image);


    try {

      const response = await api.post("/lost-items/", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });


      console.log(response.data);

      alert("Lost Item Reported Successfully!");


      // clear form
      setItemName("");
      setCategory("");
      setDescription("");
      setLocation("");
      setDateLost("");
      setImage(null);


      // Dashboard ki move avuthundi
      navigate("/dashboard");


    } catch (error) {

      console.error("Error:", error);


      if (error.response) {

        console.log("Status:", error.response.status);
        console.log("Data:", error.response.data);

        alert(JSON.stringify(error.response.data));

      } else {

        alert("Failed to connect with server.");

      }

    }

  };


  return (

    <div className="container">

      <h2>Report Lost Item</h2>


      <form onSubmit={handleSubmit}>


        <input
          type="text"
          placeholder="Item Name"
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
          required
        />

        <br /><br />


        <input
          type="text"
          placeholder="Category (Bag, Mobile, Laptop...)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />

        <br /><br />


        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <br /><br />


        <input
          type="date"
          value={dateLost}
          onChange={(e) => setDateLost(e.target.value)}
          required
        />

        <br /><br />


        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />

        <br /><br />


        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
          required
        />


        <br /><br />


        <button type="submit">
          Submit Lost Item
        </button>


      </form>


    </div>

  );

}


export default ReportLost;