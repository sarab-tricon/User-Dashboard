import { useEffect, useReducer } from "react";

const initialState = {
    posts: [],
    loading: false,
    error: "",
};

function reducer(state, action) {
    switch (action.type) {
        case "LOADING":
            return { ...state, loading: true, error: "" };
        case "SUCCESS":
            return { posts: action.payload, loading: false, error: "" };
        case "ERROR":
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
}

export default function UserPosts({ user, onBack }) {
    const [state, dispatch] = useReducer(reducer, initialState);

    useEffect(() => {
        async function fetchPosts() {
            dispatch({ type: "LOADING" });

            try {
                const res = await fetch(
                    `https://jsonplaceholder.typicode.com/posts?userId=${user.id}`
                );

                if (!res.ok) throw new Error("Failed to fetch posts");

                const data = await res.json();

                dispatch({ type: "SUCCESS", payload: data });
            } catch (err) {
                dispatch({ type: "ERROR", payload: err.message });
            }
        }

        fetchPosts();
    }, [user.id]);

    return (
        <div>
            <button onClick={onBack} style={{ marginBottom: 20 }}>
                ← Back to Users
            </button>

            <h2>{user.name}'s Posts</h2>

            {state.loading && <p>Loading posts...</p>}
            {state.error && <p style={{ color: "red" }}>{state.error}</p>}

            {state.posts.map((post) => (
                <div
                    key={post.id}
                    style={{
                        border: "1px solid #999",
                        padding: 10,
                        marginBottom: 10,
                    }}
                >
                    <h3>{post.title}</h3>
                    <p>{post.body}</p>
                </div>
            ))}
        </div>
    );
}
