import { MapPin, Clock, DollarSign, Star, ChevronRight, Bookmark } from 'lucide-react'

const typeColors = {
  ajil: 'bg-blue-50 text-blue-700',
  ajilchin: 'bg-green-50 text-green-700',
  dadlaga: 'bg-orange-50 text-orange-700',
  surgalt: 'bg-purple-50 text-purple-700',
}

const typeLabels = {
  ajil: 'Ажил',
  ajilchin: 'Ажилтан',
  dadlaga: 'Дадлага',
  surgalt: 'Сургалт',
}

export default function JobCard({ job, onView, onApply, showApply = false }) {
  const priceField = job.type === 'surgalt' ? job.une_hansh : (job.tsalin || job.huls)

  return (
    <div className="bg-white rounded-2xl border border-slate-100 hover:border-blue-200 hover:shadow-md transition-all p-5 cursor-pointer group"
      onClick={() => onView && onView(job)}>
      <div className="flex items-start justify-between gap-3">
        {/* Company logo placeholder */}
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center flex-shrink-0 text-lg">
          {job.baiguulgiin_ner?.[0] || '🏢'}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-slate-800 text-sm leading-snug group-hover:text-blue-700 transition-colors line-clamp-2">
              {job.garchig}
            </h3>
            <Bookmark className="w-4 h-4 text-slate-300 hover:text-blue-500 flex-shrink-0 mt-0.5 transition-colors" />
          </div>
          <p className="text-xs text-slate-500 mt-0.5 truncate">{job.baiguulgiin_ner}</p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${typeColors[job.type] || 'bg-slate-50 text-slate-600'}`}>
          {typeLabels[job.type] || job.type}
        </span>
        {job.chiglel && (
          <span className="text-xs px-2.5 py-1 rounded-full bg-slate-50 text-slate-600 font-medium">{job.chiglel}</span>
        )}
      </div>

      <div className="mt-3 space-y-1.5">
        {job.hayg && (
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="truncate">{job.hayg}</span>
          </div>
        )}
        {job.turshlaga && (
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Clock className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="truncate">Туршлага: {job.turshlaga}</span>
          </div>
        )}
        {priceField && (
          <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-semibold">
            <DollarSign className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="truncate">₮{priceField}</span>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-xs text-slate-400">
          {new Date(job.created_at).toLocaleDateString('mn-MN')}
        </span>
        <button onClick={e => { e.stopPropagation(); onView && onView(job) }}
          className="flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-800 transition-colors">
          Дэлгэрэнгүй <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
}
