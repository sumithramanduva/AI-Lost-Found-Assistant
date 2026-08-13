import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        background: "#0d6efd",
        padding: "15px",
        display: "flex",
        gap: "15px",
        alignItems: "center",
      }}
    >
      <h2 style={{ color: "white", marginRight: "30px" }}>
        AI Lost & Found
      </h2>

      <Link style={{ color: "white" }} to="/">
        Home
      </Link>

      <Link style={{ color: "white" }} to="/lost">
        Report Lost
      </Link>

      <Link style={{ color: "white" }} to="/found">
        Report Found
      </Link>

      <Link style={{ color: "white" }} to="/search">
        Search
      </Link>

      <Link style={{ color: "white" }} to="/dashboard">
        Dashboard
      </Link>

      <Link style={{ color: "white" }} to="/matches">
        Matches
      </Link>

      <Link style={{ color: "white" }} to="/login">
        Login
      </Link>

      <Link style={{ color: "white" }} to="/register">
        Register
      </Link>

    </nav>
  );
}

export default Navbar;