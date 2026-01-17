import React,{useEffect,useState} from "react";
import UserCard from "./components/UserCard";

function App() {
  const [users,setUsers]=useState([]);
  const [loading,setLoading]=useState(true);
  const[error,setError]=useState(null);
  const[searchText ,setSearchText]=useState("");
  useEffect(() => {
  const fetchUsers = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      const data = await response.json();
      setUsers(data);
    } catch (error) {
      setError("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  fetchUsers();
}, []);

if (loading) {
  return <h2>Loading...</h2>;
}

if (error) {
  return <h2>{error}</h2>;
}

const filteredUsers=users.filter((user)=>
  user.name.toLowerCase().includes(searchText.toLowerCase()));


  return (
        <div className="app-container">
      <input
        type="text"
        placeholder="Search by name..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        className="search-bar"
      />

      <div className="user-grid">
        {searchText
        ?filteredUsers.map((user) => (
          <UserCard
            key={user.id}
            name={user.name}
            email={user.email}
            company={user.company.name}
          />
        ))
      :null}
      </div>
    </div>
  );
}

export default App;
