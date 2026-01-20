interface Option {
    value: string
    label: string
}

interface Props {
    value: string
    placeholder: string
    options: Option[]
    disabled?: boolean
    onChange: (v: string) => void
}

export function SelectField({
                                value,
                                placeholder,
                                options,
                                disabled,
                                onChange,
                            }: Props) {
    return (
        <select value={value} disabled={disabled} onChange={e => onChange(e.target.value)}>
            <option value="">{placeholder}</option>
            {options.map(o => (
                <option key={o.value} value={o.value}>
                    {o.label}
                </option>
            ))}
        </select>
    )
}
