import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logoutHandler = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          DSA Tracker 🚀
        </Link>

        <button className="btn btn-danger" onClick={logoutHandler}>
          Logout
        </button>
      </div>
    </nav>
  );
}
