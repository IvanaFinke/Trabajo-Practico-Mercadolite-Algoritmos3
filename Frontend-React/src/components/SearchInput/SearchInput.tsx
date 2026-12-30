import { IconButton, InputAdornment, TextField } from '@mui/material'

interface Props {
    value: string
    onChange: (value: string) => void
    onSearch: (value: string) => void
    placeholder?: string
    className?: string
}

const SearchInput = ({
    value,
    onChange,
    onSearch,
    placeholder = 'Buscar...',
    className,
}: Props) => {
    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        onSearch(value)
    }

    return (
        <form className={className} onSubmit={handleSubmit}>
            <TextField
                fullWidth
                size="small"
                value={value}
                placeholder={placeholder}
                onChange={(event) => onChange(event.target.value)}
                slotProps={{
                    input: {
                        endAdornment: (
                            <InputAdornment position="end">
                                <IconButton type="submit">🔍</IconButton>
                            </InputAdornment>
                        ),
                    },
                }}
            />
        </form>
    )
}

export default SearchInput
