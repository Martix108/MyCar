import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./useAuth";
import { likeApi, vehicleApi } from "../api";
import type { Vehicle } from "../types";

export function useUserPanel() {
    const { user, isLoading } = useAuth();
    const navigate = useNavigate();

    const [userVehicles, setUserVehicles] = useState<Vehicle[]>([]);
    const [likedVehicles, setLikedVehicles] = useState<Vehicle[]>([]);
    const [loading, setLoading] = useState(true);

    // zabezpieczenie strony
    useEffect(() => {
        if (!isLoading && !user) {
            navigate("/", { replace: true });
        }
    }, [user, isLoading, navigate]);

    // pobranie ogłoszeń użytkownika i polubionych
    useEffect(() => {
        if (!user) return;

        void (async () => {
            setLoading(true);
            try {
                const allVehicles = await vehicleApi.getAll();

                const myVehicles = allVehicles
                    .filter((v) => v.userId === user.id)
                    .sort((a, b) => b.id - a.id);
                setUserVehicles(myVehicles);


                const allLikes = await likeApi.getAll();

                const myLikes = allLikes
                  .filter(like => like.userId === user.id)
                  .sort((a, b) => b.id - a.id);

                if (myLikes.length === 0) {
                  setLikedVehicles([]);
                  return;
                }

                const lastLikedVehicleId = myLikes[0].vehicleId;

                const lastLikedVehicle = allVehicles.find(
                  v => v.id === lastLikedVehicleId
                );

                setLikedVehicles(
                  lastLikedVehicle ? [lastLikedVehicle] : []
                );
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        })();
    }, [user]);

    return { user, loading, userVehicles, likedVehicles };
}
