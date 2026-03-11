import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import { Briefcase, Eye, EyeOff, Mail, Lock, User, Building2 } from 'lucide-react'

export default function Login() {
  const { login, register } = useAuth()
  const navigate = useNavigate()
  const [tab, setTab] = useState('login')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ email: '', password: '', ovog: '', ner: '', role: 'user' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (tab === 'login') {
        await login(form.email, form.password)
      } else {
        await register(form)
      }
      navigate('/')
      toast.success('Тавтай морил! 👋')
    } catch (err) {
      toast.error(err.response?.data?.error || 'Алдаа гарлаа')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md fade-in">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-4 shadow-lg shadow-blue-600/30">
            <Briefcase className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">JobHub</h1>
          <p className="text-blue-300 mt-1 text-sm">Монголын ажлын бирж</p>
        </div>

        {/* Card */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl">
          {/* Tabs */}
          <div className="flex bg-white/5 rounded-2xl p-1 mb-6">
            <button onClick={() => setTab('login')} className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${tab === 'login' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' : 'text-blue-200 hover:text-white'}`}>
              Нэвтрэх
            </button>
            <button onClick={() => setTab('register')} className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${tab === 'register' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' : 'text-blue-200 hover:text-white'}`}>
              Бүртгүүлэх
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {tab === 'register' && (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <div className="relative">
                    <User className="absolute left-3 top-3.5 w-4 h-4 text-blue-400" />
                    <input className="w-full bg-white/10 border border-white/10 rounded-xl pl-9 pr-4 py-3 text-white placeholder-blue-300/60 text-sm focus:outline-none focus:border-blue-400 focus:bg-white/15 transition-all"
                      placeholder="Овог" value={form.ovog} onChange={e => setForm({...form, ovog: e.target.value})} />
                  </div>
                  <div className="relative">
                    <User className="absolute left-3 top-3.5 w-4 h-4 text-blue-400" />
                    <input className="w-full bg-white/10 border border-white/10 rounded-xl pl-9 pr-4 py-3 text-white placeholder-blue-300/60 text-sm focus:outline-none focus:border-blue-400 focus:bg-white/15 transition-all"
                      placeholder="Нэр" value={form.ner} onChange={e => setForm({...form, ner: e.target.value})} />
                  </div>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => setForm({...form, role: 'user'})}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium border transition-all ${form.role === 'user' ? 'bg-blue-600 border-blue-500 text-white' : 'border-white/10 text-blue-300 hover:border-blue-400'}`}>
                    <User className="w-4 h-4" /> Хэрэглэгч
                  </button>
                  <button type="button" onClick={() => setForm({...form, role: 'company'})}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium border transition-all ${form.role === 'company' ? 'bg-blue-600 border-blue-500 text-white' : 'border-white/10 text-blue-300 hover:border-blue-400'}`}>
                    <Building2 className="w-4 h-4" /> Байгууллага
                  </button>
                </div>
              </>
            )}

            <div className="relative">
              <Mail className="absolute left-3 top-3.5 w-4 h-4 text-blue-400" />
              <input type="email" required className="w-full bg-white/10 border border-white/10 rounded-xl pl-9 pr-4 py-3 text-white placeholder-blue-300/60 text-sm focus:outline-none focus:border-blue-400 focus:bg-white/15 transition-all"
                placeholder="Email хаяг" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
            </div>

            <div className="relative">
              <Lock className="absolute left-3 top-3.5 w-4 h-4 text-blue-400" />
              <input type={showPass ? 'text' : 'password'} required className="w-full bg-white/10 border border-white/10 rounded-xl pl-9 pr-10 py-3 text-white placeholder-blue-300/60 text-sm focus:outline-none focus:border-blue-400 focus:bg-white/15 transition-all"
                placeholder="Нууц үг" value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-3.5 text-blue-400 hover:text-blue-200 transition-colors">
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            <button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all shadow-lg shadow-blue-600/30 mt-2">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Түр хүлээнэ үү...
                </span>
              ) : tab === 'login' ? 'Нэвтрэх' : 'Бүртгүүлэх'}
            </button>
          </form>

          {tab === 'login' && (
            <div className="mt-4 p-3 bg-white/5 rounded-xl text-xs text-blue-300">
              <p className="font-medium mb-1">Туршилтын бүртгэл:</p>
              <p>👤 user@jobhub.mn / user123</p>
              <p>👑 admin@jobhub.mn / admin123</p>
              <p>🏢 company@jobhub.mn / company123</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
