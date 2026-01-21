import { useEffect, useState } from "react";
import { vehicleApi, likeApi, photoApi } from "../api";
import type { Vehicle, Like } from "../types";

export function useUserAds(userId: string | null, isUserAd: boolean, isLikedAd: boolean) {
  const [ads, setAds] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;

    const loadAds = async () => {
      setLoading(true);
      try {
        const allVehicles = await vehicleApi.getAll();

        if (isUserAd) {
          const myVehicles = allVehicles
            .filter(v => v.userId === Number(userId))
            .sort((a, b) => b.id - a.id);
          setAds(myVehicles);
        } else if (isLikedAd) {
          const likes: Like[] = await likeApi.getAll({ userId: Number(userId) });
          const likedVehicleIds = likes.map(l => l.vehicleId);

          const likedVehicles = allVehicles
            .filter(v => likedVehicleIds.includes(v.id))
            .sort((a, b) => b.id - a.id);

          setAds(likedVehicles);
        } else {
          setAds([]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    void loadAds();
  }, [userId, isUserAd, isLikedAd]);

  const deleteAd = async (id: number) => {
    if (!window.confirm("Czy na pewno usunąć ogłoszenie?")) return;

    try {
      await photoApi.deleteAll(id);

      await vehicleApi.remove(id);

      setAds(prev => prev.filter(a => a.id !== id));
    } catch (err) {
      console.error(err);
      alert("Błąd przy usuwaniu ogłoszenia lub zdjęć");
    }
  };

  const deleteLike = async (id: number) => {
    if (!window.confirm("Usunąć z polubionych?")) return;

    try {
      await likeApi.removeByVehicle(id);
      setAds(prev => prev.filter(a => a.id !== id));
    } catch (err) {
      console.error(err);
      alert("Błąd przy usuwaniu polubienia");
    }
  };

  return { ads, loading, deleteAd, deleteLike };
}
