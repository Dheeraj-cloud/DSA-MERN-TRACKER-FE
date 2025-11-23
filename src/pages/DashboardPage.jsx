import { useEffect, useState } from "react";
import api from "../api/axiosClient";
import { Link } from "react-router-dom";

export default function DashboardPage() {
  const [chapters, setChapters] = useState([]);
  const token = JSON.parse(localStorage.getItem("user"))?.token;

  useEffect(() => {
    const fetchChapters = async () => {
      try {
        const res = await api.get("/api/chapters", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setChapters(res.data);
      } catch (err) {
        console.error("Error loading chapters:", err);
      }
    };

    fetchChapters();
  }, [token]);

  return (
    <div className="container py-4">
      <h3 className="fw-bold mb-4 text-center">📚 DSA Sheet Chapters</h3>

      <div className="row g-3">
        {chapters.map((chapter) => (
          <div key={chapter._id} className="col-md-4">
            <Link
              to={`/chapters/${chapter._id}`}
              className="text-decoration-none"
            >
              <div className="card shadow-sm p-3 h-100">
                <h5 className="fw-semibold">{chapter.title}</h5>
                <p className="text-muted small">Click to View Problems →</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
