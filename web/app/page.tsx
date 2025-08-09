export default function Page() {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-medium">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <a href="/properties" className="p-4 border rounded bg-white hover:bg-gray-50">管理建物</a>
        <a href="/lands" className="p-4 border rounded bg-white hover:bg-gray-50">管理土地</a>
        <a href="/clients" className="p-4 border rounded bg-white hover:bg-gray-50">管理客戶</a>
      </div>
      <p className="text-sm text-gray-600">請先至「登入」頁使用 demo 帳號：demo@example.com / password123</p>
    </div>
  );
}