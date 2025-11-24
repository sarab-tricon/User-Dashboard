export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Search by name or email..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        padding: 8,
        marginBottom: 20,
        width: "100%",
        fontSize: 16,
      }}
    />
  );
}
