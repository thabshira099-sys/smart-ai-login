

function Dashboard() {



    const storedUser = localStorage.getItem("currentUser");

  const user = storedUser ? JSON.parse(storedUser) : null;

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">

      <div className="rounded-2xl bg-white p-10 text-center shadow-lg">

        <h1 className="text-3xl font-bold text-purple-700">
          Hello {user?.username || "User"}!
        </h1>

        <p className="mt-3 text-gray-500">
          Welcome to SMARTAI Dashboard.
        </p>

      </div>

    </div>
  );
}

export default Dashboard;