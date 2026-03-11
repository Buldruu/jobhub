import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Briefcase, Users, GraduationCap, BookOpen, Wallet, LayoutDashboard, LogOut, User, ShieldCheck, ChevronRight } from 'lucide-react'

const navItems = [
  { to: '/', label: 'Нүүр', icon: LayoutDashboard, exact: true },
  { to: '/jobs', label: 'Ажил хайх', icon: Briefcase },
  { to: '/employees', label: 'Ажилтан хайх', icon: Users },
  { to: '/internship', label: 'Дадлага', icon: GraduationCap },
  { to: '/training', label: 'Сургалт', icon: BookOpen },
  { to: '/finance', label: 'Санхүү', icon: Wallet },
]

export default function Sidebar({ mobile, onClose }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <aside className="w-64 bg-white border-r border-slate-100 flex flex-col h-full shadow-sm">
      {/* Logo */}
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-md shadow-blue-600/20">
            <Briefcase className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-slate-800 text-lg leading-none">JobHub</h1>
            <p className="text-xs text-slate-500 mt-0.5">Монголын ажлын бирж</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(({ to, label, icon: Icon, exact }) => (
          <NavLink key={to} to={to} end={exact} onClick={onClose}
            className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group ${isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'}`}>
            {({ isActive }) => (
              <>
                <Icon className={`w-4.5 h-4.5 flex-shrink-0 ${isActive ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'}`} style={{width:'18px',height:'18px'}} />
                <span className="flex-1">{label}</span>
                {isActive && <ChevronRight className="w-3.5 h-3.5 text-blue-400" />}
              </>
            )}
          </NavLink>
        ))}

        {user?.role === 'admin' && (
          <NavLink to="/admin" onClick={onClose}
            className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group ${isActive ? 'bg-orange-50 text-orange-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'}`}>
            {({ isActive }) => (
              <>
                <ShieldCheck className={`w-4.5 h-4.5 flex-shrink-0 ${isActive ? 'text-orange-600' : 'text-slate-400'}`} style={{width:'18px',height:'18px'}} />
                <span className="flex-1">Админ</span>
              </>
            )}
          </NavLink>
        )}
      </nav>

      {/* User section */}
      <div className="p-4 border-t border-slate-100">
        <NavLink to="/profile" className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors group mb-2">
          <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
            <User className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-800 truncate">
              {user?.ovog && user?.ner ? `${user.ovog} ${user.ner}` : user?.email?.split('@')[0]}
            </p>
            <p className="text-xs text-slate-500 capitalize">
              {user?.role === 'admin' ? '👑 Админ' : user?.role === 'company' ? '🏢 Байгууллага' : '👤 Хэрэглэгч'}
            </p>
          </div>
        </NavLink>
        <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-colors">
          <LogOut className="w-4 h-4" />
          Гарах
        </button>
      </div>
    </aside>
  )
}
