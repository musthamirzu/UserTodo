import UserList from "./components/UserList";

export default function HomePage() {
  return (
    <>
      <h1 className="text-2xl font-bold mb-6">All Users</h1>
      <UserList />
    </>
  );
}
