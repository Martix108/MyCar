import { useSearchParams } from 'react-router-dom'
import Header from '../Header/Header'
import './AdPage.css'
import { useAd } from '../../hooks/useAd'
import { AdCarousel } from '../../components/AdPage/AdPageCarousel'
import { AdDetails } from '../../components/AdPage/AdPageDetails'

export default function AdPage() {
    const [searchParams] = useSearchParams()
    const adId = searchParams.get('id')

    const { ad, photoUrls, error } = useAd(adId)

    if (error) return <div>{error}</div>
    if (!ad) return <div>Ładowanie...</div>

    return (
        <>
            <Header />

            <div className="main-container-ad-page">
                <div className="photo-info">
                    <div className="photos">
                        <div className="ad-slider">
                            <AdCarousel photos={photoUrls} />
                        </div>
                    </div>

                    <div className="info">{ad.description}</div>
                </div>

                <AdDetails ad={ad} />
            </div>
        </>
    )
}
