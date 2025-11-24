import { useEffect, useState } from "react";
import SearchBar from "./SearchBar";

export default function UserList({ onUserSelect }) {
    const [users, setUsers] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("");

    useEffect(() => {
        async function fetchUsers() {
            try {
                const res = await fetch("https://jsonplaceholder.typicode.com/users");

                if (!res.ok) throw new Error("Failed to fetch users");

                const data = await res.json();
                setUsers(data);
                setFiltered(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchUsers();
    }, []);


    //sorting
    useEffect(() => {
        let sorted = [...filtered];

        if (sort === "name-asc") {
            sorted.sort((a, b) => a.name.localeCompare(b.name));
        }
        if (sort === "name-desc") {
            sorted.sort((a, b) => b.name.localeCompare(a.name));
        }
        if (sort === "email-asc") {
            sorted.sort((a, b) => a.email.localeCompare(b.email));
        }

        setFiltered(sorted);
    }, [sort]);


    //search filter
    useEffect(() => {
        const s = search.toLowerCase();
        setFiltered(
            users.filter(
                (u) =>
                    u.name.toLowerCase().includes(s) ||
                    u.email.toLowerCase().includes(s)
            )
        );
    }, [search, users]);

    if (loading) return <p>Loading users...</p>;
    if (error) return <p style={{ color: "red" }}>{error}</p>;


    //highlight text 
    function highlightMatch(text, search) {
        if (!search) return text;

        const regex = new RegExp(`(${search})`, "gi");

        return text.replace(regex, (match) => `<mark>${match}</mark>`);
    }

    return (
        <div>
            <SearchBar value={search} onChange={setSearch} />


            <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                style={{
                    padding: 8,
                    marginBottom: 20,
                    fontSize: 16,
                }}
            >
                <option value="">Sort Users</option>
                <option value="name-asc">Name (A–Z)</option>
                <option value="name-desc">Name (Z–A)</option>
                <option value="email-asc">Email (A–Z)</option>
            </select>

            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "16px",
                }}
            >
                {filtered.map((user) => (
                    <div
                        key={user.id}
                        onClick={() => onUserSelect(user)}
                        style={{
                            border: "1px solid #ccc",
                            padding: 10,
                            width: "250px",
                            cursor: "pointer",
                        }}
                    >
                        <h3 dangerouslySetInnerHTML={{ __html: highlightMatch(user.name, search) }} />
                        <p dangerouslySetInnerHTML={{ __html: highlightMatch(user.email, search) }} />

                    </div>
                ))}
            </div>

            {filtered.length === 0 && <p>No users found.</p>}
        </div>
    );
}
