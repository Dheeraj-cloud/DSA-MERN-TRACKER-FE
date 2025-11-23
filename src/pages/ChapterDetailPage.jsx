import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axiosClient";

export default function ChapterDetailPage() {
  const { chapterId } = useParams();
  const [chapterTitle, setChapterTitle] = useState("");
  const [problems, setProblems] = useState([]);
  const [completed, setCompleted] = useState(new Set());

  const token = JSON.parse(localStorage.getItem("user"))?.token;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [chaptersRes, problemsRes, progressRes] = await Promise.all([
          api.get("/api/chapters", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          api.get(`/api/chapters/${chapterId}/problems`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          api.get("/api/progress", {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        const chapter = chaptersRes.data.find((c) => c._id === chapterId);
        setChapterTitle(chapter?.title || "DSA Chapter");

        setProblems(problemsRes.data);

        const completedIds = progressRes.data;
        const problemIds = new Set(problemsRes.data.map((p) => p._id));
        const filteredCompleted = completedIds.filter((id) =>
          problemIds.has(id)
        );

        setCompleted(new Set(filteredCompleted));
      } catch (err) {
        console.error("Data loading error:", err);
      } finally {
      }
    };

    fetchData();
  }, [chapterId, token]);

  const toggleCompleted = async (problemId) => {
    try {
      const isDone = completed.has(problemId);

      const res = await api.post(
        "/api/progress",
        { problem: problemId, isCompleted: !isDone },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const updated = new Set(completed);
      if (res.data.isCompleted) updated.add(problemId);
      else updated.delete(problemId);
      setCompleted(updated);
    } catch (err) {
      console.error("Progress update failed:", err);
    }
  };

  return (
    <div className="container py-4">
      {/* Chapter Title + Progress */}
      <div className="text-center mb-4">
        <h3 className="fw-bold">{chapterTitle} 📘</h3>
        <p className="text-muted fw-semibold">
          Completed: {completed.size} / {problems.length}
        </p>

        <div
          className="progress mx-auto"
          style={{ maxWidth: "420px", height: "10px" }}
        >
          <div
            className="progress-bar bg-success"
            role="progressbar"
            style={{
              width: `${(completed.size / (problems.length || 1)) * 100}%`,
            }}
          ></div>
        </div>
      </div>

      {/* Problems Grid */}
      <div className="row g-4">
        {problems.map((p) => (
          <div key={p._id} className="col-md-4">
            <div
              className={`card p-3 shadow-sm border-2 h-100 ${
                completed.has(p._id) ? "border-success" : "border-light"
              }`}
              style={{ borderRadius: "12px" }}
            >
              <h6 className="fw-bold">{p.title}</h6>

              {/* Complete Toggle */}
              <div className="form-check mt-2">
                <input
                  type="checkbox"
                  className="form-check-input"
                  checked={completed.has(p._id)}
                  onChange={() => toggleCompleted(p._id)}
                />
                <label className="form-check-label small fw-semibold">
                  {completed.has(p._id) ? "Completed ✔" : "Mark Completed"}
                </label>
              </div>

              {/* Action Buttons */}
              <div className="d-flex gap-2 mt-3">
                {p.youtubeUrl && (
                  <a
                    href={p.youtubeUrl}
                    className="btn btn-danger btn-sm flex-fill"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ▶ Video
                  </a>
                )}

                {p.practiceUrl && (
                  <a
                    href={p.practiceUrl}
                    className="btn btn-dark btn-sm flex-fill"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    💻 Practice
                  </a>
                )}

                {p.articleUrl ? (
                  <a
                    href={p.articleUrl}
                    className="btn btn-secondary btn-sm flex-fill"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    📖 Article
                  </a>
                ) : (
                  <button
                    className="btn btn-outline-secondary btn-sm flex-fill"
                    disabled
                  >
                    ❌ No Article
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
