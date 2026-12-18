import { CloseIcon, SearchIcon } from './Icons';

export default function SearchBar({ value, onChange }) {
  return (
    <div className="search">
      <SearchIcon size={18} className="search__icon" />
      <input
        type="search"
        className="search__input"
        placeholder="Search headphones, watches, keyboards…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search products"
      />
      {value && (
        <button type="button" className="search__clear" onClick={() => onChange('')} aria-label="Clear search">
          <CloseIcon size={16} />
        </button>
      )}
    </div>
  );
}
