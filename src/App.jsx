import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import Wishlist from "./components/Wishlist";
import Register from "./components/Register";
import Sidebar from "./components/Sidebar";
import Login from "./components/Login";

const App = () => {
  return (
    <BrowserRouter>
      <div className="flex flex-col md:flex-row">
        <Sidebar />
        <div className="flex-1">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="*" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
