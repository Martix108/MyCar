import { Link } from 'react-router-dom'
import { photoApi } from '../../api'
import type { RandomVehicle } from '../../types'

interface Props {
    vehicle: RandomVehicle
}

export function RandomAd({ vehicle }: Props) {
    return (
        <div className="home-ad-section">
            {vehicle.mainPhotoId && (
                <img
                    src={photoApi.getUrl(vehicle.id, vehicle.mainPhotoId)}
                    alt=""
                />
            )}

            <div className="home-ad-label">
                <Link to={`/ad-page?id=${vehicle.id}`}>
                    LOSOWE OGŁOSZENIE
                </Link>
            </div>

            <div className="home-ad-description">
                {vehicle.brand.name.toUpperCase()} {vehicle.model.name}
                {" | "} {vehicle.year}
                {" | "} {vehicle.mileage} km
                {" | "} {vehicle.price} zł
            </div>
        </div>
    )
}
