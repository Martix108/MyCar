import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import SearchPage from "./pages/SearchPage";
import LoginForm from "./pages/LoginForm.tsx";
import UserPanel from "./pages/UserPanel.tsx";

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/wyszukiwarka" element={<SearchPage />} />
                <Route path="/logowanie" element={<LoginForm />} />
                <Route path="/userpanel" element={<UserPanel />} />
            </Routes>
    </BrowserRouter>
  );
}