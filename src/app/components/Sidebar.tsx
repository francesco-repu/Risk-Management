import { LayoutDashboard, Database, AlertTriangle, Shield, Target, Grid, FileText, LogOut, User } from 'lucide-react';

interface SidebarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  username: string;
  onLogout: () => void;
}

export function Sidebar({ currentPage, setCurrentPage, username, onLogout }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'assets', label: 'Asset Management', icon: Database },
    { id: 'vulnerabilities', label: 'Vulnerability Management', icon: AlertTriangle },
    { id: 'threats', label: 'Threat Management', icon: Shield },
    { id: 'controls', label: 'Control Management', icon: Target },
    { id: 'matrix1', label: 'Matrix 1 (Asset × Vuln)', icon: Grid },
    { id: 'matrix2', label: 'Matrix 2 (Vuln × Threat)', icon: Grid },
    { id: 'matrix3', label: 'Matrix 3 (Threat × Control)', icon: Grid },
    { id: 'hasil', label: 'Hasil Analisis', icon: FileText },
  ];

  return (
    <div className="w-64 bg-blue-900 text-white p-4 flex flex-col h-screen">
      <div className="mb-8">
        <h1 className="text-xl font-bold mb-1">Risk Management</h1>
        <p className="text-blue-200 text-sm">RS Advent Manado</p>
      </div>

      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`w-full flex items-start gap-3 px-3 py-2 rounded-lg transition-colors ${
                currentPage === item.id
                  ? 'bg-blue-700 text-white'
                  : 'text-blue-100 hover:bg-blue-800'
              }`}
            >
              <Icon size={20} className="flex-shrink-0 mt-0.5" />
              <span className="text-sm text-left">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto space-y-3">
        {/* User Info */}
        <div className="px-3 py-3 bg-blue-800 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <User size={16} className="text-blue-200" />
            <span className="text-xs text-blue-200">Logged in as:</span>
          </div>
          <p className="text-sm font-semibold text-white truncate">{username}</p>
        </div>

        {/* Logout Button */}
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-red-200 hover:bg-red-900 transition-colors"
        >
          <LogOut size={20} />
          <span className="text-sm">Logout</span>
        </button>

        {/* Footer */}
        <div className="pt-3 border-t border-blue-700">
          <p className="text-xs text-blue-300 text-center">
            © 2026 RS Advent Manado
          </p>
        </div>
      </div>
    </div>
  );
}
