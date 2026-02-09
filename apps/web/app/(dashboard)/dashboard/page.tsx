export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gray-900">
      <nav className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-white">Dashboard</h1>
          <button className="text-gray-400 hover:text-white transition-colors">
            Logout
          </button>
        </div>
      </nav>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-white mb-4">Welcome back!</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-white">Card 1</h3>
            <p className="text-gray-400 mt-2">Add your content here</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-white">Card 2</h3>
            <p className="text-gray-400 mt-2">Add your content here</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-white">Card 3</h3>
            <p className="text-gray-400 mt-2">Add your content here</p>
          </div>
        </div>
      </div>
    </main>
  );
}
