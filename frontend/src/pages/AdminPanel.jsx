import { useState, useEffect } from 'react'
import { useAuth, API } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'
import { ShieldCheck, Users, Briefcase, Trash2, BarChart3, RefreshCw } from 'lucide-react'

export default function AdminPanel() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [tab, setTab] = useState('users')
  const [users, setUsers] = useState([])
  const [jobs, setJobs] = useState([])
  const [stats, setStats] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user?.role !== 'admin') { navigate('/'); return }
    loadData()
  }, [user])

  const loadData = async () => {
    setLoading(true)
    try {
      const [u, j, s] = await Promise.all([
        axios.get(`${API}/users`),
        axios.get(`${API}/jobs?limit=100`),
        axios.get(`${API}/users/stats`)
      ])
      setUsers(u.data)
      setJobs(j.data.jobs)
      setStats(s.data)
    } catch { }
    setLoading(false)
  }

  const deleteUser = async (id) => {
    if (!confirm('Энэ хэрэглэгчийг устгах уу?')) return
    try {
      await axios.delete(`${API}/users/${id}`)
      setUsers(u => u.filter(x => x.id !== id))
      toast.success('Хэрэглэгч устгагдлаа')
    } catch { toast.error('Алдаа гарлаа') }
  }

  const deleteJob = async (id) => {
    if (!confirm('Энэ зарыг устгах уу?')) return
    try {
      await axios.delete(`${API}/jobs/${id}`)
      setJobs(j => j.filter(x => x.id !== id))
      toast.success('Зар устгагдлаа')
    } catch { toast.error('Алдаа гарлаа') }
  }

  const roleLabel = { user: '👤 Хэрэглэгч', admin: '👑 Админ', company: '🏢 Байгууллага' }
  const typeLabel = { ajil: 'Ажил', ajilchin: 'Ажилтан', dadlaga: 'Дадлага', surgalt: 'Сургалт' }

  return (
    <div>
      {/* Header */}
      <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-3xl p-5 mb-5 border border-orange-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-orange-500 rounded-xl flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">Админ самбар</h1>
              <p className="text-sm text-slate-500">Системийн удирдлага</p>
            </div>
          </div>
          <button onClick={loadData} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 transition-colors">
            <RefreshCw className="w-4 h-4" /> Шинэчлэх
          </button>
        </div>

        {/* Stats */}
        <div className="mt-4 grid grid-cols-4 gap-3">
          {[
            { label: 'Хэрэглэгч', value: stats.totalUsers || 0, color: 'text-blue-600' },
            { label: 'Байгууллага', value: stats.totalCompanies || 0, color: 'text-emerald-600' },
            { label: 'Зар', value: stats.totalJobs || 0, color: 'text-orange-600' },
            { label: 'Өргөдөл', value: stats.totalApplications || 0, color: 'text-purple-600' },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-white/70 rounded-xl p-3 text-center">
              <p className={`text-2xl font-bold ${color}`}>{value}</p>
              <p className="text-xs text-slate-500 mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-4">
        <button onClick={() => setTab('users')} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${tab === 'users' ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border border-slate-200'}`}>
          <Users className="w-4 h-4" /> Хэрэглэгчид
        </button>
        <button onClick={() => setTab('jobs')} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${tab === 'jobs' ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border border-slate-200'}`}>
          <Briefcase className="w-4 h-4" /> Зарууд
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-400">Ачааллаж байна...</div>
      ) : tab === 'users' ? (
        <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
          <div className="divide-y divide-slate-50">
            {users.map(u => (
              <div key={u.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50 transition-colors group">
                <div className="w-9 h-9 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center text-sm font-bold text-blue-700">
                  {(u.ovog || u.email)?.[0]?.toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate">
                    {u.ovog && u.ner ? `${u.ovog} ${u.ner}` : u.email}
                  </p>
                  <p className="text-xs text-slate-400 truncate">{u.email} · {roleLabel[u.role]}</p>
                </div>
                <span className="text-xs text-slate-400">{new Date(u.created_at).toLocaleDateString('mn-MN')}</span>
                {u.role !== 'admin' && (
                  <button onClick={() => deleteUser(u.id)} className="opacity-0 group-hover:opacity-100 w-7 h-7 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center transition-all">
                    <Trash2 className="w-3.5 h-3.5 text-red-500" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
          <div className="divide-y divide-slate-50">
            {jobs.map(job => (
              <div key={job.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50 transition-colors group">
                <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center text-base flex-shrink-0">
                  {job.baiguulgiin_ner?.[0] || '💼'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate">{job.garchig}</p>
                  <p className="text-xs text-slate-400">{job.baiguulgiin_ner} · <span className="text-blue-600">{typeLabel[job.type]}</span></p>
                </div>
                <span className="text-xs text-slate-400 hidden sm:block">{new Date(job.created_at).toLocaleDateString('mn-MN')}</span>
                <button onClick={() => deleteJob(job.id)} className="opacity-0 group-hover:opacity-100 w-7 h-7 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center transition-all">
                  <Trash2 className="w-3.5 h-3.5 text-red-500" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
