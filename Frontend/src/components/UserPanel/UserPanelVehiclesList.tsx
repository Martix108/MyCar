import { Link } from "react-router-dom";
import { photoApi } from "../../api";
import type { Vehicle } from "../../types";

interface VehicleCardProps {
    vehicle: Vehicle;
    userId?: number; // do generowania linków "Pokaż wszystko"
    isLiked?: boolean;
}

export function VehicleCard({ vehicle, userId, isLiked }: VehicleCardProps) {
    return (
        <>
        <div className="my-cars-photo-info">
            <div className="my-cars-photo">
                {vehicle.photos?.[0] ? (
                    <img
                        src={photoApi.getUrl(vehicle.id, vehicle.photos[0].id)}
                        alt={vehicle.title}
                    />
                ) : (
                    <div className="no-photo">Brak zdjęcia</div>
                )}
            </div>
            <div>
                <div className="my-cars-info-title">{vehicle.title}</div>
                <div className="my-cars-info-price">
                    {vehicle.price.toLocaleString("pl-PL")} zł
                </div>
            </div>
        </div>
        {userId && (
            <div className="my-data-change">
                <Link
                    to={`/user-advertisements?id=${userId}&${
                        isLiked ? "is_liked_ad=1" : "is_user_ad=1"
                    }`}
                >
                    Pokaż wszystko
                </Link>
            </div>
        )}
    </>
)}
