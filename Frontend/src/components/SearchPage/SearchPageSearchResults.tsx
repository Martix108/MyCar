import type { Vehicle } from '../../types'
import { SearchResultCard } from './SearchPageResultCard'

interface Props {
    results: Vehicle[]
}

export function SearchResults({ results }: Props) {
    return (
        <section className="results">
            {results.map(car => (
                <SearchResultCard key={car.id} car={car} />
            ))}
        </section>
    )
}
