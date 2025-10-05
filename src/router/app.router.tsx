import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { appRoutes } from "@/router";
import { DetailScene, ListScene } from "@/scenes";
import { MainLayout } from "@/layout";

export const AppRouter : React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path={appRoutes.root} element={<MainLayout><ListScene /></MainLayout>} />
        <Route path={appRoutes.detail} element={<MainLayout><DetailScene /></MainLayout>} />
        <Route path="*" element={<Navigate to={appRoutes.root} />} />
      </Routes>
    </Router>
  );
}