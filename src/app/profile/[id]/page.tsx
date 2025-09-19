export default async function UserProfile({ params }: any) {
  const data = await fetch(`http://localhost:3000/api/profile/${params.id}`);
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>User profile</h1>
      <hr />
      <p className="text-3xl">Profile Page {params.id}</p>
    </div>
  );
}
