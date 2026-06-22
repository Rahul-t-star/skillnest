function Profile() {
  const user = localStorage.getItem("user");

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">Profile</h1>

      <p className="mt-4 text-lg">
        Welcome, {user || "Guest"}
      </p>
    </div>
  );
}

export default Profile;