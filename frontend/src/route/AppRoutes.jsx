import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import Layout from "../webpages/components/Layout";
import Login from "../webpages/Login";
import Register from "../webpages/Register";
import Readings from "../webpages/Readings";
import Reports from "../webpages/Reports";

const protectedPage = (Page) => (
  <ProtectedRoute>
    <Layout>
      <Page />
    </Layout>
  </ProtectedRoute>
);

const AppRoutes = () => (
  <Routes>
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/readings" element={protectedPage(Readings)} />
    <Route path="/reports" element={protectedPage(Reports)} />
    <Route path="*" element={<Navigate to="/readings" replace />} />
  </Routes>
);

export default AppRoutes;