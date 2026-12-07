import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import DashboardPage from "./pages/DashboardPage";
import NotFoundPage from "./pages/NotFoundPage";
const AnalyticsPage = lazy(() => import("./pages/AnalyticsPage"));
function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {" "}
      <Navbar />{" "}
      <main className="max-w-5xl mx-auto px-4 py-6">
        {" "}
        <Suspense
          fallback={
            <p className="text-center text-gray-500 py-10">Loading page...</p>
          }
        >
          {" "}
          <Routes>
            {" "}
            <Route path="/" element={<DashboardPage />} />{" "}
            <Route path="/analytics" element={<AnalyticsPage />} />{" "}
            <Route path="*" element={<NotFoundPage />} />{" "}
          </Routes>{" "}
        </Suspense>{" "}
      </main>{" "}
    </div>
  );
}
export default App;
