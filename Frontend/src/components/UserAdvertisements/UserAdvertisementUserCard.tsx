import { Link } from "react-router-dom";
import { photoApi } from "../../api";
import type { Vehicle } from "../../types";

interface Props {
  ad: Vehicle;
  isUserAd: boolean;
  isLikedAd: boolean;
  onDeleteAd: (id: number) => void;
  onDeleteLike: (id: number) => void;
}

export function UserAdCard({ ad, isUserAd, isLikedAd, onDeleteAd, onDeleteLike }: Props) {
  return (
    <div className="card">
      <div className="my-cars-photo">
        {ad.photos?.[0] ? (
          <img src={photoApi.getUrl(ad.id, ad.photos[0].id)} alt={ad.title} />
        ) : (
          <div className="no-photo">Brak zdjęcia</div>
        )}
      </div>

      <div className="car-details">
        <div className="car-title">
          <Link to={`/ad-page?id=${ad.id}`}>{ad.title}</Link>
        </div>

        <div className="car-info">
          {ad.mileage.toLocaleString("pl-PL")} km | {ad.fuel} | {ad.gearbox} | {ad.year}
        </div>

        <div className="car-location">
          {isUserAd && (
            <button className="delete-button" onClick={() => onDeleteAd(ad.id)}>
              Usuń ogłoszenie
            </button>
          )}
          {isLikedAd && (
            <button className="delete-button" onClick={() => onDeleteLike(ad.id)}>
              Usuń z polubionych
            </button>
          )}
        </div>
      </div>

      <div className="price">{ad.price.toLocaleString("pl-PL")} zł</div>
    </div>
  );
}
