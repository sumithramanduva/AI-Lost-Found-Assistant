import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import ReportLost from "./pages/ReportLost";
import ReportFound from "./pages/ReportFound";
import LostItems from "./pages/LostItems";
import SearchItem from "./pages/SearchItem";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Matches from "./pages/Matches";


function App() {

  return (
    <>
      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        {/* Report Lost Item */}
        <Route path="/lost" element={<ReportLost />} />

        {/* Report Found Item */}
        <Route path="/found" element={<ReportFound />} />

        {/* Lost Items List */}
        <Route path="/lost-items" element={<LostItems />} />

        {/* Search Item */}
        <Route path="/search" element={<SearchItem />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* AI Matches */}
        <Route path="/matches" element={<Matches />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

      </Routes>

      <Footer />
    </>
  );
}


export default App;