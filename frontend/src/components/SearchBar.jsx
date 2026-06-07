export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-wrapper">
      <input
        type="text"
        className="search-bar"
        placeholder="Tafuta bidhaa..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}