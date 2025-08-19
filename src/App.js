import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Portfolio/Home";
import Login from "./pages/Admin/Login";
import { AuthProvider } from "./context/AuthContext";
import { AppProvider } from "./context/AppContext";
import PrivateRoute from "./components/Admin/PrivateRoute";
import AdminLayout from "./components/Admin/AdminLayout";

// Lazy load admin subpages
const AdminHome = lazy(() => import("./pages/Admin/AdminHome"));
const ProjectList = lazy(() => import("./components/Admin/ProjectList"));
const CertificateList = lazy(() =>
  import("./components/Admin/CertificateList")
);
const SkillsList = lazy(() => import("./components/Admin/SkillsList"));
const SiteConfigEdit = lazy(() => import("./components/Admin/siteConfigEdit"));

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/admin/login" element={<Login />} />

            {/* Protect all /admin routes with PrivateRoute and AdminLayout */}
            <Route
              path="/admin/*"
              element={
                <PrivateRoute>
                  <AdminLayout />
                </PrivateRoute>
              }
            >
              {/* Nested admin routes */}
              <Route
                index
                element={
                  <Suspense fallback={<div>Loading...</div>}>
                    <AdminHome />
                  </Suspense>
                }
              />
              <Route
                path="projects"
                element={
                  <Suspense fallback={<div>Loading...</div>}>
                    <ProjectList />
                  </Suspense>
                }
              />
              <Route
                path="certificates"
                element={
                  <Suspense fallback={<div>Loading...</div>}>
                    <CertificateList />
                  </Suspense>
                }
              />
              <Route
                path="skills"
                element={
                  <Suspense fallback={<div>Loading...</div>}>
                    <SkillsList />
                  </Suspense>
                }
              />
              <Route
                path="siteConfig"
                element={
                  <Suspense fallback={<div>Loading...</div>}>
                    <SiteConfigEdit />
                  </Suspense>
                }
              />
              {/* Add more admin nested routes here */}
            </Route>
          </Routes>
        </Router>
      </AppProvider>
    </AuthProvider>
  );
}
