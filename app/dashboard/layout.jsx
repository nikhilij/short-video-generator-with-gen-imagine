// app/dashboard/layout.jsx
import Header from "./_components/Header";
import SideNav from "./_components/SideNav";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* ── Header ── */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <Header />
      </header>

      <div className="flex flex-1">
        {/* ── Fixed Sidebar ── */}
        <aside className="w-64 bg-white border-r border-gray-200 fixed inset-y-0 left-0 mt-[57px] overflow-y-auto">
          <SideNav />
        </aside>

        {/* ── Main content (pushed right by the sidebar) ── */}
        <main className="flex-1 ml-64 p-6 bg-gray-50 min-h-screen">
          {children}
        </main>
      </div>
    </div>
  );
}