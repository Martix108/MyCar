import Header from "../Header/Header";
import { AdminPanelForm } from "../../components/AdminPanel/AdminPanelForm.tsx";
import { useAdminPanelForm } from "../../hooks/useAdminPanelForm";
import "./AdminPanel.css"

export default function AdminPanelPage() {
    const adminHook = useAdminPanelForm();

    return (
        <>
            <Header />
            <AdminPanelForm {...adminHook} />
        </>
    );
}
