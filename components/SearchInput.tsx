interface Props {
    value: string;
    onChange: (value:string)=>void;
    onSearch: () => void
}

export function SearchInput({value, onChange, onSearch}: Props) {
    return (
        <div className="search">
            <input type="text" className="searchInput" placeholder="Search movie..."
            value={value} onChange={(e) => onChange(e.target.value)}/>
            <button className="searchButton" onClick={onSearch}>Search</button>
        </div>
    )
}
