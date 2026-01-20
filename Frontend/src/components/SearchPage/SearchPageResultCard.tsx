import { Link } from 'react-router-dom'
import { photoApi } from '../../api'
import type { Vehicle } from '../../types'

interface Props {
    car: Vehicle
}

export function SearchResultCard({ car }: Props) {
    return (
        <div className="card">
            <div>
                <img
                    src={
                        car.photos?.[0]?.id
                            ? photoApi.getUrl(car.id, car.photos[0].id)
                            : "/assets/Logo-strony.png"
                    }
                    alt={car.title}
                />
            </div>

            <div className="car-details">
                <div className="car-title">
                    <Link to={`/ad-page?id=${car.id}`}>
                        {car.title}
                    </Link>
                </div>

                <div className="car-info">
                    {car.mileage.toLocaleString("pl-PL")} km | {car.fuel} | {car.gearbox} | {car.year}
                </div>

                <div className="car-location">
                    {car.user.name} | {car.location.city}
                </div>
            </div>

            <div className="price">
                {car.price.toLocaleString("pl-PL")} zł
            </div>
        </div>
    )
}
