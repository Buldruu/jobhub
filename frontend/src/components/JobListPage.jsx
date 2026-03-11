import { useState, useEffect, useCallback } from 'react'
import { Search, Plus, Filter, RefreshCw } from 'lucide-react'
import axios from 'axios'
import { API } from '../context/AuthContext'
import { useAuth } from '../context/AuthContext'
import JobCard from './JobCard'
import JobModal from './JobModal'
import PostJobForm from './PostJobForm'

const CHIGLEL = ['Бүгд', 'IT', 'Санхүү', 'Маркетинг', 'Инженер', 'Эрүүл мэнд', 'Боловсрол', 'Худалдаа', 'Хууль', 'Бусад']

export default function JobListPage({ type, title, subtitle, color = 'blue', canPost = true }) {
  const { user } = useAuth()
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [chiglel, setChiglel] = useState('Бүгд')
  const [selected, setSelected] = useState(null)
  const [showPost, setShowPost] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({ type, limit: 50 })
      if (search) params.set('q', search)
      if (chiglel !== 'Бүгд') params.set('chiglel', chiglel)
      const { data } = await axios.get(`${API}/jobs?${params}`)
      setJobs(data.jobs)
    } catch { }
    setLoading(false)
  }, [type, search, chiglel])

  useEffect(() => { load() }, [load])

  const colorMap = {
    blue: { tag: 'bg-blue-600', btn: 'bg-blue-600 hover:bg-blue-700', header: 'from-blue-50 to-blue-100/50' },
    green: { tag: 'bg-emerald-600', btn: 'bg-emerald-600 hover:bg-emerald-700', header: 'from-emerald-50 to-emerald-100/50' },
    orange: { tag: 'bg-orange-600', btn: 'bg-orange-600 hover:bg-orange-700', header: 'from-orange-50 to-orange-100/50' },
    purple: { tag: 'bg-purple-600', btn: 'bg-purple-600 hover:bg-purple-700', header: 'from-purple-50 to-purple-100/50' },
  }
  const c = colorMap[color] || colorMap.blue

  return (
    <div>
      {/* Header */}
      <div className={`bg-gradient-to-br ${c.header} rounded-3xl p-5 mb-5 border border-white`}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-800">{title}</h1>
            <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>
          </div>
          {canPost && (
            <button onClick={() => setShowPost(true)} className={`flex items-center gap-2 ${c.btn} text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-sm transition-all`}>
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Зар нэмэх</span>
            </button>
          )}
        </div>

        {/* Search */}
        <div className="mt-4 relative">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
          <input className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-blue-400 shadow-sm"
            placeholder="Хайх..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>

        {/* Chiglel filter */}
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
          {CHIGLEL.map(c2 => (
            <button key={c2} onClick={() => setChiglel(c2)}
              className={`flex-shrink-0 text-xs px-3 py-1.5 rounded-full font-medium transition-all ${chiglel === c2 ? `${c.tag} text-white shadow-sm` : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'}`}>
              {c2}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm text-slate-500">{jobs.length} зар олдлоо</p>
        <button onClick={load} className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-600 transition-colors">
          <RefreshCw className="w-3.5 h-3.5" /> Шинэчлэх
        </button>
      </div>

      {/* Job list */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {Array(6).fill(0).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-slate-100 p-5 animate-pulse">
              <div className="flex gap-3 mb-3">
                <div className="w-11 h-11 bg-slate-100 rounded-xl" />
                <div className="flex-1"><div className="h-4 bg-slate-100 rounded mb-2" /><div className="h-3 bg-slate-100 rounded w-2/3" /></div>
              </div>
              <div className="space-y-2"><div className="h-3 bg-slate-100 rounded" /><div className="h-3 bg-slate-100 rounded w-3/4" /></div>
            </div>
          ))}
        </div>
      ) : jobs.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-4xl mb-3">🔍</div>
          <p className="text-slate-500 font-medium">Зар олдсонгүй</p>
          <p className="text-slate-400 text-sm mt-1">Хайлтын нөхцлийг өөрчилж үзнэ үү</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {jobs.map(job => (
            <JobCard key={job.id} job={job} onView={setSelected} />
          ))}
        </div>
      )}

      {selected && (
        <JobModal job={selected} onClose={() => setSelected(null)} onDelete={id => setJobs(j => j.filter(x => x.id !== id))} />
      )}

      {showPost && (
        <PostJobForm type={type} onClose={() => setShowPost(false)} onSuccess={job => setJobs(j => [job, ...j])} />
      )}
    </div>
  )
}
