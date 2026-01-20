import { useSearchParams } from 'react-router-dom'

export function useSearchParamsState() {
    const [searchParams, setSearchParams] = useSearchParams()

    const get = (key: string) => searchParams.get(key) || ""

    const set = (key: string, value: string) => {
        const next = new URLSearchParams(searchParams)

        if (value) {
            next.set(key, value)
        } else {
            next.delete(key)
        }

        setSearchParams(next, {replace: true})
    }

    const clear = () => {
        setSearchParams(new URLSearchParams())
    }

    return { get, set, clear, searchParams }
}
