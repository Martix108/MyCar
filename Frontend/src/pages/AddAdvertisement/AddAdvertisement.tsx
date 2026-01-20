import Header from "../Header/Header";
import { AddAdvertisementForm } from "../../components/AddAdvertisement/AddAdvertisementForm";
import { useAddAdvertisementForm } from "../../hooks/useAddAdvertisement";
import './AddAdvertisement.css'

export default function AddAdvertisementPage() {
    const formHook = useAddAdvertisementForm();

    return (
        <>
            <Header />
            <AddAdvertisementForm {...formHook} />
        </>
    );
}
