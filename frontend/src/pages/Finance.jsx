import { useState, useEffect } from 'react'
import { TrendingUp, TrendingDown, ArrowRightLeft, PiggyBank, Plus, Trash2, Wallet } from 'lucide-react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { API } from '../context/AuthContext'

const typeConfig = {
  orlogo: { label: 'Орлого', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50', sign: '+' },
  zarlaga: { label: 'Зарлага', icon: TrendingDown, color: 'text-red-500', bg: 'bg-red-50', sign: '-' },
  shiljuuleg: { label: 'Шилжүүлэг', icon: ArrowRightLeft, color: 'text-blue-600', bg: 'bg-blue-50', sign: '→' },
  barilt: { label: 'Хуримтлал', icon: PiggyBank, color: 'text-purple-600', bg: 'bg-purple-50', sign: '💰' },
}

function fmt(n) {
  return (n || 0).toLocaleString('mn-MN')
}

export default function Finance() {
  const [summary, setSummary] = useState({})
  const [txns, setTxns] = useState([])
  const [tab, setTab] = useState('all')
  const [showAdd, setShowAdd] = useState(false)
  const [form, setForm] = useState({ type: 'orlogo', amount: '', tailbar: '' })
  const [loading, setLoading] = useState(true)

  const loadData = async () => {
    setLoading(true)
    try {
      const [s, t] = await Promise.all([
        axios.get(`${API}/finance/summary`),
        axios.get(`${API}/finance/transactions`)
      ])
      setSummary(s.data)
      setTxns(t.data)
    } catch { }
    setLoading(false)
  }

  useEffect(() => { loadData() }, [])

  const handleAdd = async (e) => {
    e.preventDefault()
    if (!form.amount) return toast.error('Дүн оруулна уу')
    try {
      await axios.post(`${API}/finance`, form)
      toast.success('Бичлэг нэмэгдлээ')
      setShowAdd(false)
      setForm({ type: 'orlogo', amount: '', tailbar: '' })
      loadData()
    } catch { toast.error('Алдаа гарлаа') }
  }

  const handleDelete = async (id) => {
    if (!confirm('Энэ бичлэгийг устгах уу?')) return
    try {
      await axios.delete(`${API}/finance/${id}`)
      toast.success('Устгагдлаа')
      loadData()
    } catch { toast.error('Алдаа гарлаа') }
  }

  const filtered = tab === 'all' ? txns : txns.filter(t => t.type === tab)

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Санхүү</h1>
          <p className="text-sm text-slate-500">Санхүүгийн мэдээллийг хянах</p>
        </div>
        <button onClick={() => setShowAdd(!showAdd)} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-all">
          <Plus className="w-4 h-4" /> Нэмэх
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        <div className="bg-white rounded-2xl border border-slate-100 p-4 col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
              <Wallet className="w-4 h-4 text-slate-600" />
            </div>
            <span className="text-xs text-slate-500 font-medium">Үлдэгдэл</span>
          </div>
          <p className="text-2xl font-bold text-slate-800">₮{fmt(summary.uldegdel)}</p>
        </div>
        {Object.entries(typeConfig).map(([key, cfg]) => {
          const Icon = cfg.icon
          return (
            <div key={key} className="bg-white rounded-2xl border border-slate-100 p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-8 h-8 ${cfg.bg} rounded-lg flex items-center justify-center`}>
                  <Icon className={`w-4 h-4 ${cfg.color}`} />
                </div>
                <span className="text-xs text-slate-500 font-medium">{cfg.label}</span>
              </div>
              <p className={`text-lg font-bold ${cfg.color}`}>₮{fmt(summary[key])}</p>
            </div>
          )
        })}
      </div>

      {/* Add form */}
      {showAdd && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 mb-5 shadow-sm">
          <h3 className="font-semibold text-slate-800 mb-4">Шинэ бичлэг нэмэх</h3>
          <form onSubmit={handleAdd} className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <select className="border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400"
              value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
              {Object.entries(typeConfig).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>
            <input type="number" placeholder="Дүн ₮" required
              className="border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400"
              value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} />
            <input placeholder="Тайлбар" 
              className="border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400"
              value={form.tailbar} onChange={e => setForm({...form, tailbar: e.target.value})} />
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-xl text-sm transition-all">
              Нэмэх
            </button>
          </form>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 mb-4 overflow-x-auto">
        {[['all', 'Бүгд'], ...Object.entries(typeConfig).map(([k, v]) => [k, v.label])].map(([key, label]) => (
          <button key={key} onClick={() => setTab(key)}
            className={`flex-shrink-0 text-xs px-3 py-1.5 rounded-full font-medium transition-all ${tab === key ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border border-slate-200'}`}>
            {label}
          </button>
        ))}
      </div>

      {/* Transactions */}
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-slate-400">Ачааллаж байна...</div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center">
            <div className="text-3xl mb-2">💳</div>
            <p className="text-slate-500">Бичлэг байхгүй байна</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {filtered.map(txn => {
              const cfg = typeConfig[txn.type] || typeConfig.orlogo
              const Icon = cfg.icon
              return (
                <div key={txn.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50 transition-colors group">
                  <div className={`w-9 h-9 ${cfg.bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-4 h-4 ${cfg.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{txn.tailbar || cfg.label}</p>
                    <p className="text-xs text-slate-400">{new Date(txn.created_at).toLocaleDateString('mn-MN')}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-sm font-bold ${cfg.color}`}>{cfg.sign} ₮{fmt(txn.amount)}</span>
                    <button onClick={() => handleDelete(txn.id)} className="opacity-0 group-hover:opacity-100 w-7 h-7 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center transition-all">
                      <Trash2 className="w-3.5 h-3.5 text-red-500" />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
