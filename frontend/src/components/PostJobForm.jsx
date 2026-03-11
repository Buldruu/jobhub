import { useState } from 'react'
import { X, Plus } from 'lucide-react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { API } from '../context/AuthContext'

const CHIGLEL_LIST = ['IT', 'Санхүү', 'Маркетинг', 'Инженер', 'Эрүүл мэнд', 'Боловсрол', 'Худалдаа', 'Хууль', 'Бусад']

export default function PostJobForm({ type, onClose, onSuccess }) {
  const [form, setForm] = useState({
    type, garchig: '', baiguulgiin_ner: '', chiglel: '', chadvar: '', turshlaga: '',
    hayg: '', huseh_medleg: '', tsalin: '', huls: '', hugatsaa: '', urdchilgaa_huls: '', une_hansh: '', nemelt: ''
  })
  const [loading, setLoading] = useState(false)

  const set = (k, v) => setForm(f => ({...f, [k]: v}))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.garchig) return toast.error('Гарчиг шаардлагатай')
    setLoading(true)
    try {
      const { data } = await axios.post(`${API}/jobs`, form)
      toast.success('Зар амжилттай нэмэгдлээ! 🎉')
      onSuccess && onSuccess(data)
      onClose()
    } catch (err) {
      toast.error(err.response?.data?.error || 'Алдаа гарлаа')
    } finally { setLoading(false) }
  }

  const inp = "w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100 transition-all"

  const typeLabels = { ajil: 'Ажил зар нэмэх', ajilchin: 'Ажилтан хайх зар', dadlaga: 'Дадлага зар нэмэх', surgalt: 'Сургалт нэмэх' }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between rounded-t-3xl">
          <h2 className="font-bold text-slate-800">{typeLabels[type] || 'Зар нэмэх'}</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center">
            <X className="w-4 h-4 text-slate-600" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-500 mb-1 block">Гарчиг *</label>
            <input className={inp} placeholder="Жнэ: Frontend Хөгжүүлэгч" value={form.garchig} onChange={e => set('garchig', e.target.value)} required />
          </div>

          {type !== 'surgalt' && (
            <div>
              <label className="text-xs font-semibold text-slate-500 mb-1 block">Байгууллагын нэр</label>
              <input className={inp} placeholder="Байгууллагын нэр" value={form.baiguulgiin_ner} onChange={e => set('baiguulgiin_ner', e.target.value)} />
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-500 mb-1 block">Чиглэл</label>
              <select className={inp} value={form.chiglel} onChange={e => set('chiglel', e.target.value)}>
                <option value="">Сонгох</option>
                {CHIGLEL_LIST.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500 mb-1 block">
                {type === 'surgalt' ? 'Үнэ ₮' : type === 'ajilchin' ? 'Хүлээгдэж буй цалин' : 'Цалин ₮'}
              </label>
              <input className={inp} placeholder="2,000,000" value={type === 'surgalt' ? form.une_hansh : form.tsalin}
                onChange={e => set(type === 'surgalt' ? 'une_hansh' : 'tsalin', e.target.value)} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-500 mb-1 block">Чадвар</label>
              <input className={inp} placeholder="React, Node.js..." value={form.chadvar} onChange={e => set('chadvar', e.target.value)} />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500 mb-1 block">Туршлага</label>
              <input className={inp} placeholder="2+ жил" value={form.turshlaga} onChange={e => set('turshlaga', e.target.value)} />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-500 mb-1 block">Байршил</label>
            <input className={inp} placeholder="Улаанбаатар, СБД" value={form.hayg} onChange={e => set('hayg', e.target.value)} />
          </div>

          {type !== 'surgalt' && (
            <div>
              <label className="text-xs font-semibold text-slate-500 mb-1 block">Шаардлага / Хүлээж буй мэдлэг</label>
              <textarea className={`${inp} h-20 resize-none`} placeholder="Ажилтанд тавих шаардлага..." value={form.huseh_medleg} onChange={e => set('huseh_medleg', e.target.value)} />
            </div>
          )}

          {(type === 'ajilchin') && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-500 mb-1 block">Хугацаа</label>
                <input className={inp} placeholder="Тогтмол / 3 сар" value={form.hugatsaa} onChange={e => set('hugatsaa', e.target.value)} />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500 mb-1 block">Урьдчилгаа</label>
                <input className={inp} placeholder="500,000" value={form.urdchilgaa_huls} onChange={e => set('urdchilgaa_huls', e.target.value)} />
              </div>
            </div>
          )}

          <div>
            <label className="text-xs font-semibold text-slate-500 mb-1 block">Нэмэлт мэдээлэл</label>
            <textarea className={`${inp} h-20 resize-none`} placeholder="Нэмэлт тайлбар..." value={form.nemelt} onChange={e => set('nemelt', e.target.value)} />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-3 border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
              Цуцлах
            </button>
            <button type="submit" disabled={loading} className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold py-3 rounded-xl text-sm transition-all">
              <Plus className="w-4 h-4" />
              {loading ? 'Нэмж байна...' : 'Зар нэмэх'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
