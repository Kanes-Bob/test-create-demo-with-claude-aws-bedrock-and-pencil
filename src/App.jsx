import { Routes, Route, Navigate } from "react-router-dom";
import { InsurancePortal } from "./components/InsurancePortal";
import { HeatstrokeInsurance } from "./components/HeatstrokeInsurance";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<InsurancePortal />} />
      <Route path="/apply" element={<HeatstrokeInsurance />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
