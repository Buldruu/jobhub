import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Briefcase, Users, GraduationCap, BookOpen, Wallet, TrendingUp, ArrowRight, ShieldCheck } from 'lucide-react'
import axios from 'axios'
import { API } from '../context/AuthContext'

const cards = [
  { label: 'Ажил хайх', icon: Briefcase, color: 'from-blue-500 to-blue-600', path: '/jobs', desc: 'Танд тохирсон ажлыг олоорой' },
  { label: 'Ажилтан хайх', icon: Users, color: 'from-emerald-500 to-emerald-600', path: '/employees', desc: 'Ур чадвартай ажилтан олох' },
  { label: 'Дадлага', icon: GraduationCap, color: 'from-orange-500 to-orange-600', path: '/internship', desc: 'Дадлагын боломж олоорой' },
  { label: 'Сургалт', icon: BookOpen, color: 'from-purple-500 to-purple-600', path: '/training', desc: 'Мэргэжлийн сургалтанд хамрагдах' },
  { label: 'Санхүү', icon: Wallet, color: 'from-rose-500 to-rose-600', path: '/finance', desc: 'Санхүүгийн мэдээллээ хянах' },
]

export default function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [stats, setStats] = useState({ totalJobs: 0, totalUsers: 0 })

  useEffect(() => {
    if (user?.role === 'admin') {
      axios.get(`${API}/users/stats`).then(r => setStats(r.data)).catch(() => {})
    }
    // Get public job count
    axios.get(`${API}/jobs?limit=1`).then(r => setStats(s => ({...s, totalJobs: r.data.total}))).catch(() => {})
  }, [user])

  const greeting = () => {
    const h = new Date().getHours()
    if (h < 12) return 'Өглөөний мэнд'
    if (h < 18) return 'Өдрийн мэнд'
    return 'Оройн мэнд'
  }

  const displayName = user?.ovog && user?.ner ? `${user.ovog} ${user.ner}` : user?.email?.split('@')[0]

  return (
    <div>
      {/* Welcome header */}
      <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700 rounded-3xl p-6 md:p-8 mb-6 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -right-10 -top-10 w-48 h-48 bg-white rounded-full" />
          <div className="absolute -right-4 bottom-0 w-32 h-32 bg-white rounded-full" />
        </div>
        <div className="relative">
          <p className="text-blue-200 text-sm mb-1">{greeting()},</p>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">{displayName} 👋</h2>
          <p className="text-blue-200 text-sm">
            {user?.role === 'admin' ? '👑 Системийн Администратор' : user?.role === 'company' ? '🏢 Байгууллагын данс' : 'JobHub - таны ажлын замналын хамтрагч'}
          </p>

          {/* Stats */}
          <div className="mt-5 flex gap-4">
            <div className="bg-white/15 rounded-2xl px-4 py-2.5">
              <p className="text-2xl font-bold">{stats.totalJobs}</p>
              <p className="text-xs text-blue-200">Нийт зар</p>
            </div>
            {user?.role === 'admin' && (
              <>
                <div className="bg-white/15 rounded-2xl px-4 py-2.5">
                  <p className="text-2xl font-bold">{stats.totalUsers}</p>
                  <p className="text-xs text-blue-200">Хэрэглэгч</p>
                </div>
                <div className="bg-white/15 rounded-2xl px-4 py-2.5">
                  <p className="text-2xl font-bold">{stats.totalApplications || 0}</p>
                  <p className="text-xs text-blue-200">Өргөдөл</p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Admin quick access */}
      {user?.role === 'admin' && (
        <button onClick={() => navigate('/admin')}
          className="w-full bg-orange-50 hover:bg-orange-100 border border-orange-200 rounded-2xl p-4 flex items-center gap-3 mb-6 transition-colors">
          <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 text-left">
            <p className="font-semibold text-orange-800 text-sm">Админ хяналтын самбар</p>
            <p className="text-xs text-orange-600">Хэрэглэгч, зар удирдах</p>
          </div>
          <ArrowRight className="w-4 h-4 text-orange-400" />
        </button>
      )}

      {/* Navigation cards */}
      <h3 className="text-sm font-semibold text-slate-500 mb-3 uppercase tracking-wide">Хурдан хандах</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {cards.map(({ label, icon: Icon, color, path, desc }) => (
          <button key={path} onClick={() => navigate(path)}
            className="bg-white hover:shadow-md border border-slate-100 hover:border-slate-200 rounded-2xl p-4 text-left transition-all group">
            <div className={`w-11 h-11 bg-gradient-to-br ${color} rounded-xl flex items-center justify-center mb-3 shadow-sm group-hover:scale-105 transition-transform`}>
              <Icon className="w-5 h-5 text-white" />
            </div>
            <p className="font-semibold text-slate-800 text-sm">{label}</p>
            <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{desc}</p>
            <div className="flex items-center gap-1 mt-2 text-xs text-blue-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
              Үзэх <ArrowRight className="w-3 h-3" />
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
