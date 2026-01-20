import Header from "../Header/Header";
import { UserData } from "../../components/UserPanel/UserPanelUserData.tsx";
import { VehicleCard } from "../../components/UserPanel/UserPanelVehiclesList.tsx";
import { useUserPanel } from "../../hooks/useUserPanel";
import './UserPanel.css'

export default function UserPanel() {
    const { user, loading, userVehicles, likedVehicles } = useUserPanel();

    if (loading) return <div>Ładowanie...</div>;
    if (!user) return <div>Błąd ładowania danych użytkownika.</div>;

    const lastAd = userVehicles[0] || null;
    const lastLikedAd = likedVehicles[0] || null;

    return (
        <>
            <Header />
            <div className="main-container">
                <UserData user={user} />

                <div className="my-cars-likes">
                    <div className="my-cars">
                        <div className="my-data-title">MOJE OGŁOSZENIA</div>
                        {lastAd ? (
                            <VehicleCard vehicle={lastAd} userId={user.id} />
                        ) : (
                            <div className="no-ads">Brak dodanych ogłoszeń.</div>
                        )}
                    </div>

                    <div className="my-likes">
                        <div className="my-data-title">POLUBIONE OGŁOSZENIA</div>
                        {lastLikedAd ? (
                            <VehicleCard vehicle={lastLikedAd} userId={user.id} isLiked />
                        ) : (
                            <div className="no-ads">Brak polubionych ogłoszeń.</div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
