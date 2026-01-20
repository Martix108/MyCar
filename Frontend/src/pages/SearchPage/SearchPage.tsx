import Header from '../Header/Header'
import { useBrands } from '../../hooks/useBrands'
import { useModels } from '../../hooks/useModels'
import { useLocations } from '../../hooks/useLocations'
import { useSearchParamsState } from '../../hooks/useSearchParamsState'
import { useSearchVehicles } from '../../hooks/useSearchVehicles'
import { SearchFilters } from '../../components/SearchPage/SearchPageSearchFilters'
import { SearchResults } from '../../components/SearchPage/SearchPageSearchResults'
import './SearchPage.css'

export default function SearchPage() {
    const brands = useBrands()
    const locations = useLocations()

    const { get, set, clear, searchParams } = useSearchParamsState()
    const models = useModels(get("brand"))

    const { results } = useSearchVehicles(Object.fromEntries(searchParams))

    return (
        <>
            <Header />

            <SearchFilters
                brands={brands}
                models={models}
                locations={locations}
                get={get}
                set={set}
                clear={clear}
            />

            <SearchResults results={results} />
        </>
    )
}
