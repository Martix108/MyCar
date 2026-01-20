import type { Vehicle } from '../../types'

interface Props {
    ad: Vehicle
}

export function AdDetails({ ad }: Props) {
    return (
        <div className="car-info-ad-page">
            <div className="car-info-title">{ad.title}</div>

            <div className="car-info-price">
                {ad.price.toLocaleString('pl-PL')} zł
            </div>

            <div className="car-info-details">
                <b>Marka:</b> {ad.brand.name} <br />
                <b>Model:</b> {ad.model.name} <br />
                <b>Przebieg:</b> {ad.mileage.toLocaleString('pl-PL')} km <br />
                <b>Rok produkcji:</b> {ad.year} <br />
                <b>Paliwo:</b> {ad.fuel} <br />
                <b>Skrzynia biegów:</b> {ad.gearbox} <br />
                <b>Typ nadwozia:</b> {ad.bodyType} <br />
                <b>Napęd:</b> {ad.driveMode} <br />
                <b>Kolor:</b> {ad.color} <br />
            </div>

            <div className="car-info-seller-map">
                <div className="car-info-seller">
                    {ad.user.name} | {ad.location.city}
                </div>

                <div className="car-info-map">
                    <iframe
                        width="100%"
                        height="100%"
                        src={`https://www.google.com/maps?q=${encodeURIComponent(
                            ad.location.city
                        )}&output=embed`}
                        style={{ border: 0 }}
                    />
                </div>
            </div>
        </div>
    )
}
