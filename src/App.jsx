import { useState } from "react";
import UserList from "./components/UserList";
import UserPosts from "./components/UserPosts";

function App() {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>React Assignment</h1>

      {/* If no user is selected → show user list */}
      {!selectedUser && (
        <UserList onUserSelect={(user) => setSelectedUser(user)} />
      )}

      {/* If a user is selected → show posts */}
      {selectedUser && (
        <UserPosts
          user={selectedUser}
          onBack={() => setSelectedUser(null)}
        />
      )}
    </div>
  );
}

export default App;
