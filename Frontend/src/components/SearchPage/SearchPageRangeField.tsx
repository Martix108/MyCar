interface Props {
    from: string
    to: string
    placeholderFrom: string
    placeholderTo: string
    onFromChange: (v: string) => void
    onToChange: (v: string) => void
}

export function RangeField({
                               from,
                               to,
                               placeholderFrom,
                               placeholderTo,
                               onFromChange,
                               onToChange,
                           }: Props) {
    return (
        <>
            <input
                type="number"
                placeholder={placeholderFrom}
                value={from}
                onChange={e => onFromChange(e.target.value)}
            />
            <input
                type="number"
                placeholder={placeholderTo}
                value={to}
                onChange={e => onToChange(e.target.value)}
            />
        </>
    )
}
