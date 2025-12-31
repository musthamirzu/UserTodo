"use client";

import { useEffect, useState } from "react";
import UserCard from "./UserCard";
import CreateUserForm from "./CreateUserForm";

export default function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const res = await fetch("http://localhost:5001/users");
    const data = await res.json();
    setUsers(data);
  };

  const handleUserCreated = (newUser) => {
    setUsers((prev) => [newUser, ...prev]);
  };

  return (
    <>
      <CreateUserForm onUserCreated={handleUserCreated} />

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {users.map((user) => (
          <UserCard key={user._id} user={user} />
        ))}
      </div>
    </>
  );
}
