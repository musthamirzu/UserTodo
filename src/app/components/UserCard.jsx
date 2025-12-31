export default function UserCard({ user }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold">{user.name}</h3>
      <p className="text-gray-600">{user.age}</p>
    </div>
  );
}
