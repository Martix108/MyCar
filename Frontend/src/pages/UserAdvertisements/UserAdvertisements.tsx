import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "../Header/Header";
import "./UserAdvertisements.css";
import { vehicleApi, likeApi, photoApi } from "../../api";
import type { Vehicle, Like } from "../../types";
import { Link } from "react-router-dom";

export default function UserAdvertisements() {
    const [searchParams] = useSearchParams();
    const userId = searchParams.get("id");
    const isUserAd = searchParams.get("is_user_ad") === "1";
    const isLikedAd = searchParams.get("is_liked_ad") === "1";

    const [ads, setAds] = useState<Vehicle[]>([]);
    const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;

    void (async () => {
      setLoading(true);
      try {
        const allVehicles = await vehicleApi.getAll();

        if (isUserAd) {
          // tylko pojazdy użytkownika
          const myVehicles = allVehicles
            .filter(v => v.userId === Number(userId))
            .sort((a, b) => b.id - a.id);
          setAds(myVehicles);
        } else if (isLikedAd) {
          // wszystkie like danego użytkownika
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
    })();
  }, [userId, isUserAd, isLikedAd]);

  const deleteAd = async (id: number) => {
    if (!window.confirm("Czy na pewno usunąć ogłoszenie?")) return;

    try {
      await vehicleApi.remove(id);
      setAds(prev => prev.filter(a => a.id !== id));
    } catch (err) {
      console.error(err);
      alert("Błąd przy usuwaniu ogłoszenia");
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

  if (loading) return <div>Ładowanie...</div>;

  return (
    <>
      <Header />
      <section className="results">
        {ads.length === 0 ? (
          <div className="no-ads">
            {isUserAd
              ? "Brak dodanych ogłoszeń."
              : isLikedAd
                ? "Brak polubionych ogłoszeń."
                : "Brak ogłoszeń."}
          </div>
        ) : (
          ads.map(ad => (
            <div className="card" key={ad.id}>
              <div className="my-cars-photo">
                {ad.photos?.[0] ? (
                  <img
                    src={photoApi.getUrl(ad.id, ad.photos[0].id)}
                    alt={ad.title}
                  />
                ) : (
                  <div className="no-photo">Brak zdjęcia</div>
                )}
              </div>

              <div className="car-details">
                <div className="car-title">
                  <Link to={`/ad/${ad.id}`}>{ad.title}</Link>
                </div>

                <div className="car-info">
                  {ad.mileage.toLocaleString("pl-PL")} km | {ad.fuel} | {ad.gearbox} | {ad.year}
                </div>

                <div className="car-location">
                  {isUserAd && (
                    <button
                      className="delete-button"
                      onClick={() => deleteAd(ad.id)}
                    >
                      Usuń ogłoszenie
                    </button>
                  )}

                  {isLikedAd && (
                    <button
                      className="delete-button"
                      onClick={() => deleteLike(ad.id)}
                    >
                      Usuń z polubionych
                    </button>
                  )}
                </div>
              </div>

              <div className="price">
                {ad.price.toLocaleString("pl-PL")} zł
              </div>
            </div>
          ))
        )}
      </section>
    </>
  );
}
