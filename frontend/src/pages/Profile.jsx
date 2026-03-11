import { useState } from 'react'
import { useAuth, API } from '../context/AuthContext'
import axios from 'axios'
import toast from 'react-hot-toast'
import { User, Save, Mail, MapPin, Briefcase, Star, DollarSign, FileText } from 'lucide-react'

const CHIGLEL = ['IT', 'Санхүү', 'Маркетинг', 'Инженер', 'Эрүүл мэнд', 'Боловсрол', 'Худалдаа', 'Хууль', 'Бусад']

export default function Profile() {
  const { user, setUser } = useAuth()
  const [form, setForm] = useState({
    ovog: user?.ovog || '', ner: user?.ner || '', chadvar: user?.chadvar || '',
    turshlaga: user?.turshlaga || '', hayg: user?.hayg || '', chiglel: user?.chiglel || '',
    tsalin: user?.tsalin || '', nemelt: user?.nemelt || ''
  })
  const [loading, setLoading] = useState(false)

  const set = (k, v) => setForm(f => ({...f, [k]: v}))

  const handleSave = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await axios.put(`${API}/auth/profile`, form)
      setUser(data)
      toast.success('Профайл шинэчлэгдлээ ✓')
    } catch { toast.error('Алдаа гарлаа') }
    setLoading(false)
  }

  const inp = "w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100 transition-all"

  return (
    <div className="max-w-2xl">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
          <User className="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-800">Миний профайл</h1>
          <div className="flex items-center gap-2 mt-1">
            <Mail className="w-3.5 h-3.5 text-slate-400" />
            <p className="text-sm text-slate-500">{user?.email}</p>
            <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-medium capitalize">
              {user?.role === 'admin' ? '👑 Админ' : user?.role === 'company' ? '🏢 Байгууллага' : '👤 Хэрэглэгч'}
            </span>
          </div>
        </div>
      </div>

      <form onSubmit={handleSave} className="bg-white rounded-3xl border border-slate-100 p-6 space-y-5 shadow-sm">
        {/* Name */}
        <div>
          <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
            <User className="w-4 h-4 text-blue-500" /> Нэр мэдээлэл
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-500 mb-1 block">Овог</label>
              <input className={inp} placeholder="Болд" value={form.ovog} onChange={e => set('ovog', e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-slate-500 mb-1 block">Нэр</label>
              <input className={inp} placeholder="Батаа" value={form.ner} onChange={e => set('ner', e.target.value)} />
            </div>
          </div>
        </div>

        <hr className="border-slate-100" />

        {/* Professional */}
        <div>
          <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-blue-500" /> Мэргэжлийн мэдээлэл
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-500 mb-1 block">Чадвар</label>
              <input className={inp} placeholder="React, Node.js, Python..." value={form.chadvar} onChange={e => set('chadvar', e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-slate-500 mb-1 block">Туршлага</label>
              <input className={inp} placeholder="3 жил" value={form.turshlaga} onChange={e => set('turshlaga', e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-slate-500 mb-1 block">Чиглэл</label>
              <select className={inp} value={form.chiglel} onChange={e => set('chiglel', e.target.value)}>
                <option value="">Сонгох</option>
                {CHIGLEL.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-500 mb-1 block">Хүлээж буй цалин ₮</label>
              <input className={inp} placeholder="2,000,000" value={form.tsalin} onChange={e => set('tsalin', e.target.value)} />
            </div>
          </div>
        </div>

        <hr className="border-slate-100" />

        {/* Location */}
        <div>
          <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-blue-500" /> Байршил
          </h3>
          <input className={inp} placeholder="Улаанбаатар, СБД, 3-р хороо" value={form.hayg} onChange={e => set('hayg', e.target.value)} />
        </div>

        <hr className="border-slate-100" />

        {/* Extra */}
        <div>
          <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
            <FileText className="w-4 h-4 text-blue-500" /> Нэмэлт
          </h3>
          <textarea className={`${inp} h-24 resize-none`} placeholder="Өөрийнхөө тухай товч бичих..." value={form.nemelt} onChange={e => set('nemelt', e.target.value)} />
        </div>

        <button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all shadow-sm">
          <Save className="w-4 h-4" />
          {loading ? 'Хадгалж байна...' : 'Хадгалах'}
        </button>
      </form>
    </div>
  )
}
