import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { DEMO, ensureDemoUsers, homeFor, loginUser } from '../utils/session'
import { Field, Header, LogoTile, Shell, useForm } from '../components/ui'

const LOGIN_ROLES = [
  { id: 'parent', chip: 'ولي أمر' },
  { id: 'specialist', chip: 'أخصائي' },
]

// shortcut: no backend yet; every submit below only validates and moves on. Wire the auth API in these handlers.

export function Login() {
  const navigate = useNavigate()
  const [role, setRole] = useState('parent')
  const [authError, setAuthError] = useState('')
  const { field, submit, fill } = useForm({ email: '', password: '' })
  const onSubmit = submit((values) => {
    const session = loginUser(values)
    if (!session) {
      setAuthError('البريد أو كلمة المرور مش صح')
      return
    }
    setAuthError('')
    navigate(homeFor(session.role))
  })
  const fillDemo = () => {
    ensureDemoUsers()
    const demo = DEMO[role] ?? DEMO.parent
    fill({ email: demo.email, password: demo.password })
    setAuthError('')
  }
  return (
    <Shell onSubmit={onSubmit}>
      <Header title="تسجيل الدخول" back="/welcome" />
      <div className="mt-8 mb-4 flex flex-col items-center gap-1.5">
        <LogoTile />
        <div className="text-[26px] font-bold text-[#2f5a8a]">تواصُل</div>
      </div>
      <div className="font-bold" id="login-role-label">نوع الحساب</div>
      <div className="grid grid-cols-2 gap-2.5" role="group" aria-labelledby="login-role-label">
        {LOGIN_ROLES.map((r) => (
          <button
            key={r.id}
            type="button"
            aria-pressed={role === r.id}
            onClick={() => setRole(r.id)}
            className={`cursor-pointer rounded-2xl border px-4 py-2.5 text-sm font-bold transition ${
              role === r.id
                ? 'border-[#4376ad] bg-[#dce8f5] text-[#2f5a8a]'
                : 'border-[#e1e7ef] bg-white text-[#5b6878] hover:border-[#4376ad]/50'
            }`}
          >
            {r.chip}
          </button>
        ))}
      </div>
      <Field label="البريد الإلكتروني" type="email" placeholder="name@example.com" autoComplete="email" dir="ltr" {...field('email')} />
      <Field label="كلمة المرور" type="password" placeholder="••••••••" autoComplete="current-password" {...field('password')} />
      {authError && (
        <p className="m-0 rounded-xl bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700" role="alert">
          {authError}
        </p>
      )}
      <button
        type="button"
        onClick={fillDemo}
        className="w-full cursor-pointer rounded-2xl bg-transparent px-4 py-3 text-[15px] font-bold text-[#2f5a8a] transition hover:bg-[#dce8f5]/60"
      >
        ملء بيانات تجريبية
      </button>
      <button
        type="submit"
        className="mt-1 w-full cursor-pointer rounded-2xl bg-[#4376ad] px-4 py-3.5 text-base font-bold text-white transition hover:bg-[#2f5a8a]"
      >
        تسجيل الدخول
      </button>
      <Link to="/forgot" className="self-center p-2 text-[17px] font-bold text-[#2f5a8a] no-underline hover:underline">
        نسيت كلمة المرور؟
      </Link>
      <div className="my-1 flex items-center gap-3 text-xs font-medium text-[#5b6878] before:h-px before:flex-1 before:bg-[#e1e7ef] after:h-px after:flex-1 after:bg-[#e1e7ef]">
        أو
      </div>
      <p className="m-0 text-center text-sm text-[#5b6878]">
        ما عندك حساب؟{' '}
        <Link to="/account-type" className="font-bold text-[#2f5a8a] no-underline hover:underline">
          إنشاء حساب
        </Link>
      </p>
    </Shell>
  )
}

export function ForgotPassword() {
  const navigate = useNavigate()
  const [sent, setSent] = useState(false)
  const emailForm = useForm({ email: '' })
  const codeForm = useForm({ code: '' })
  return (
    <Shell>
      <Header title="استعادة كلمة المرور" back="/login" />
      <p className="m-0 text-sm text-[#5b6878]">اكتبي بريدك وسنرسل لك رابطاً أو رمزاً.</p>
      <form className="contents" noValidate onSubmit={emailForm.submit(() => setSent(true))}>
        <Field label="البريد الإلكتروني" type="email" placeholder="name@example.com" autoComplete="email" dir="ltr" {...emailForm.field('email')} />
        <button
          type="submit"
          className="w-full cursor-pointer rounded-2xl bg-[#4376ad] px-4 py-3.5 text-base font-bold text-white transition hover:bg-[#2f5a8a]"
        >
          إرسال الرابط / الرمز
        </button>
      </form>
      {sent && (
        <form className="contents" noValidate onSubmit={codeForm.submit(() => navigate('/reset'))}>
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800" role="status">
            تم الإرسال. افتحي بريدك واتبعي الخطوات.
          </div>
          <Field label="رمز التحقق" placeholder="اكتبي الرمز هنا" inputMode="numeric" autoComplete="one-time-code" {...codeForm.field('code')} />
          <button
            type="submit"
            className="w-full cursor-pointer rounded-2xl border-2 border-[#4376ad] bg-transparent px-4 py-3 text-base font-bold text-[#2f5a8a] transition hover:bg-[#dce8f5]/50"
          >
            تأكيد
          </button>
        </form>
      )}
    </Shell>
  )
}

export function ResetPassword() {
  const [done, setDone] = useState(false)
  const { field, submit } = useForm({ password: '', confirm: '' })
  return (
    <Shell onSubmit={submit(() => setDone(true))}>
      <Header title="كلمة مرور جديدة" back="/forgot" />
      <p className="m-0 text-sm text-[#5b6878]">اكتبي كلمة المرور الجديدة وأكديها.</p>
      <Field label="كلمة المرور الجديدة" type="password" placeholder="٨ أحرف على الأقل" autoComplete="new-password" {...field('password')} />
      <Field label="تأكيد كلمة المرور" type="password" placeholder="أعيدي كتابتها" autoComplete="new-password" {...field('confirm')} />
      <button
        type="submit"
        className="w-full cursor-pointer rounded-2xl bg-[#4376ad] px-4 py-3.5 text-base font-bold text-white transition hover:bg-[#2f5a8a]"
      >
        حفظ كلمة المرور
      </button>
      {done && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-center text-sm font-medium text-emerald-800" role="status">
          تم تغيير كلمة المرور بنجاح
        </div>
      )}
      <div className="flex-1" />
      <Link
        to="/login"
        className="block w-full rounded-2xl border-2 border-[#4376ad] bg-transparent px-4 py-3 text-center text-base font-bold text-[#2f5a8a] no-underline transition hover:bg-[#dce8f5]/50"
      >
        تسجيل الدخول
      </Link>
    </Shell>
  )
}