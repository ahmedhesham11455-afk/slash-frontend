function Dashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-6">
        لوحة التحكم
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-gray-900 rounded-xl border border-purple-500/30 p-6 shadow-lg shadow-purple-500/10">
            <h3 className="text-gray-400 text-sm mb-2">عدد الطلاب</h3>
            <p className="text-3xl font-bold text-white">1,234</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;