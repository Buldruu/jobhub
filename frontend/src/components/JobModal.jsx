import { X, MapPin, Clock, DollarSign, Building2, BookOpen, Star, Send } from 'lucide-react'
import { useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { API } from '../context/AuthContext'
import { useAuth } from '../context/AuthContext'

const typeLabels = { ajil: 'Ажил', ajilchin: 'Ажилтан', dadlaga: 'Дадлага', surgalt: 'Сургалт' }

export default function JobModal({ job, onClose, onDelete }) {
  const { user } = useAuth()
  const [applying, setApplying] = useState(false)
  const [applied, setApplied] = useState(false)

  if (!job) return null

  const isOwner = job.poster_id === user?.id || user?.role === 'admin'
  const priceField = job.type === 'surgalt' ? job.une_hansh : (job.tsalin || job.huls)

  const handleApply = async () => {
    setApplying(true)
    try {
      await axios.post(`${API}/jobs/${job.id}/apply`)
      setApplied(true)
      toast.success('Хүсэлт амжилттай илгээгдлээ! 🎉')
    } catch (err) {
      toast.error(err.response?.data?.error || 'Алдаа гарлаа')
    } finally {
      setApplying(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Энэ зарыг устгах уу?')) return
    try {
      await axios.delete(`${API}/jobs/${job.id}`)
      toast.success('Зар устгагдлаа')
      onDelete && onDelete(job.id)
      onClose()
    } catch { toast.error('Алдаа гарлаа') }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between rounded-t-3xl">
          <span className="text-xs font-semibold bg-blue-50 text-blue-700 px-3 py-1 rounded-full">{typeLabels[job.type] || job.type}</span>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors">
            <X className="w-4 h-4 text-slate-600" />
          </button>
        </div>

        <div className="p-6">
          {/* Title */}
          <h2 className="text-xl font-bold text-slate-800 mb-1">{job.garchig}</h2>
          {job.baiguulgiin_ner && (
            <div className="flex items-center gap-2 text-slate-500 text-sm mb-4">
              <Building2 className="w-4 h-4" />
              <span>{job.baiguulgiin_ner}</span>
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-5">
            {job.chiglel && <span className="bg-blue-50 text-blue-700 text-xs px-3 py-1 rounded-full font-medium">{job.chiglel}</span>}
          </div>

          {/* Info grid */}
          <div className="space-y-3 mb-5">
            {job.hayg && (
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                <div><p className="text-xs text-slate-400 mb-0.5">Байршил</p><p className="text-slate-700">{job.hayg}</p></div>
              </div>
            )}
            {job.turshlaga && (
              <div className="flex items-start gap-3 text-sm">
                <Clock className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                <div><p className="text-xs text-slate-400 mb-0.5">Туршлага</p><p className="text-slate-700">{job.turshlaga}</p></div>
              </div>
            )}
            {job.chadvar && (
              <div className="flex items-start gap-3 text-sm">
                <Star className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                <div><p className="text-xs text-slate-400 mb-0.5">Чадвар</p><p className="text-slate-700">{job.chadvar}</p></div>
              </div>
            )}
            {priceField && (
              <div className="flex items-start gap-3 text-sm">
                <DollarSign className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                <div><p className="text-xs text-slate-400 mb-0.5">{job.type === 'surgalt' ? 'Үнэ' : 'Цалин'}</p><p className="text-emerald-600 font-semibold">₮{priceField}</p></div>
              </div>
            )}
            {job.hugatsaa && (
              <div className="flex items-start gap-3 text-sm">
                <Clock className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                <div><p className="text-xs text-slate-400 mb-0.5">Хугацаа</p><p className="text-slate-700">{job.hugatsaa}</p></div>
              </div>
            )}
          </div>

          {/* Description */}
          {job.huseh_medleg && (
            <div className="bg-slate-50 rounded-2xl p-4 mb-3">
              <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wide">Шаардлага</p>
              <p className="text-sm text-slate-700 leading-relaxed">{job.huseh_medleg}</p>
            </div>
          )}
          {job.nemelt && (
            <div className="bg-blue-50/50 rounded-2xl p-4 mb-5">
              <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wide">Нэмэлт мэдээлэл</p>
              <p className="text-sm text-slate-700 leading-relaxed">{job.nemelt}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            {!isOwner && job.type !== 'surgalt' && (
              <button onClick={handleApply} disabled={applying || applied}
                className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all text-sm">
                <Send className="w-4 h-4" />
                {applied ? 'Илгээгдлээ ✓' : applying ? 'Илгээж байна...' : 'Хүсэлт илгээх'}
              </button>
            )}
            {job.type === 'surgalt' && !isOwner && (
              <button onClick={handleApply} disabled={applying || applied}
                className="flex-1 flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all text-sm">
                <BookOpen className="w-4 h-4" />
                {applied ? 'Бүртгүүлсэн ✓' : applying ? '...' : 'Авах'}
              </button>
            )}
            {isOwner && (
              <button onClick={handleDelete} className="flex-1 bg-red-50 hover:bg-red-100 text-red-600 font-semibold py-3 rounded-xl transition-all text-sm">
                Устгах
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
