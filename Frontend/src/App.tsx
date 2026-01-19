import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage/HomePage.tsx";
import SearchPage from "./pages/SearchPage/SearchPage.tsx";
import LoginForm from "./pages/LoginForm/LoginForm.tsx";
import UserPanel from "./pages/UserPanel/UserPanel.tsx";
import ChangeUserData from "./pages/ChangeUserData/ChangeUserData.tsx";
import AddAdvertisement from "./pages/AddAdvertisement/AddAdvertisement.tsx";
import UserAdvertisements from "./pages/UserAdvertisements/UserAdvertisements.tsx";
import AdminPanel from "./pages/AdminPanel/AdminPanel.tsx";
import AdPage from "./pages/AdPage/AdPage.tsx";
import { AuthProvider } from './context/AuthContext'

export default function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/wyszukiwarka" element={<SearchPage />} />
                    <Route path="/logowanie" element={<LoginForm />} />
                    <Route path="/userpanel" element={<UserPanel />} />
                    <Route path="/change-user-data" element={<ChangeUserData />} />
                    <Route path="/add-advertisement" element={<AddAdvertisement />} />
                    <Route path="/user-advertisements" element={<UserAdvertisements />} />
                    <Route path="/admin-panel" element={<AdminPanel />} />
                    <Route path="/ad-page" element={<AdPage />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
  );
}