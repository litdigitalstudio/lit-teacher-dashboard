import "./App.css";
import Dashboard from "./pages/Dashboard";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import { Route, Routes, useNavigate } from "react-router-dom";
import { Suspense } from "react";
import { ClientConfigProvider } from "./context/ClientConfigContext";
import LoginPage from "./pages/LoginPage";
import { client } from "./client/client.gen";
import Agent from "./pages/Agent";
import Utils from "./pages/Utils";
import InsightAction from "./pages/InsightAction";
import StudentRoster from "./pages/StudentRoster";

export default function App() {
  const navigate = useNavigate();
  client.setConfig({
    baseUrl: import.meta.env.VITE_API_URL || ""
  });

  // Register 401 interceptor
  client.interceptors.error.use(async (error: unknown, response: { status?: number } | undefined) => {
    if (response?.status === 401) {
      sessionStorage.removeItem("jwt");
      navigate("/login");
    }
    return error;
  });

  return (
    <ClientConfigProvider>
      <Suspense
        fallback={
          <div className="flex flex-col items-center justify-center h-[60vh]">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300 border-t-blue-500 mb-4" />
            <span className="text-lg text-gray-600">Loading, please wait...</span>
          </div>
        }
      >
        <Routes>
          <Route path="login" element={<LoginPage />} />
          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route index element={<Dashboard />} />
              <Route path="insights/:root_cause_key" element={<InsightAction />} />
              <Route path="agent" element={<Agent />} />
              <Route path="utils" element={<Utils />} />
              <Route path="students/:student_id?" element={<StudentRoster />} />
            </Route>
          </Route>
        </Routes>
      </Suspense>
    </ClientConfigProvider>
  );
}
