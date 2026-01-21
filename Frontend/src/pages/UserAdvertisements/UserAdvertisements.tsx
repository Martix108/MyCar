import { useSearchParams } from "react-router-dom";
import Header from "../Header/Header";
import { UserAdCard } from "../../components/UserAdvertisements/UserAdvertisementUserCard.tsx";
import { useUserAds } from "../../hooks/useUserAds.ts";
import './UserAdvertisements.css'

export default function UserAdvertisementsPage() {
  const [searchParams] = useSearchParams();
  const userId = searchParams.get("id");
  const isUserAd = searchParams.get("is_user_ad") === "1";
  const isLikedAd = searchParams.get("is_liked_ad") === "1";

  const { ads, loading, deleteAd, deleteLike } = useUserAds(userId, isUserAd, isLikedAd);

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
            <UserAdCard
              key={ad.id}
              ad={ad}
              isUserAd={isUserAd}
              isLikedAd={isLikedAd}
              onDeleteAd={deleteAd}
              onDeleteLike={deleteLike}
            />
          ))
        )}
      </section>
    </>
  );
}
