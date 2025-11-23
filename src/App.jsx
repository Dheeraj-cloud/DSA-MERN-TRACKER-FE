import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import PrivateRoute from "./components/PrivateRoute";
import DashboardPage from "./pages/DashboardPage";
import ChapterDetailPage from "./pages/ChapterDetailPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import { useLoader } from "./context/LoaderContext";
import { setLoaderSetter } from "./api/axiosClient";

export default function App() {
  const { setLoading } = useLoader();
  setLoaderSetter(setLoading);
  return (
    <Router>
      <Navbar />
      <div className="page-transition"></div>
      <Routes>
        <Route path="/" element={<PrivateRoute />}>
          <Route index element={<DashboardPage />} />
          <Route path="chapters/:chapterId" element={<ChapterDetailPage />} />
        </Route>

        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </Router>
  );
}
