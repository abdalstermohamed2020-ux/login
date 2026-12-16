import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { DEMO, homeFor, registerUser } from '../utils/session'
import { Field, Header, Shell, useForm } from '../components/ui'

const ROLES = [
  { id: 'parent', title: 'ولي أمر', desc: 'أضيف طفلي وأتابع تقدمه', letter: 'أ' },
  { id: 'specialist', title: 'أخصائي', desc: 'أتابع الأطفال المرتبطين بي', letter: 'د' },
]

export function AccountType() {
  const [role, setRole] = useState('parent')
  const navigate = useNavigate()

  return (
    <Shell>
      <Header title="نوع الحساب" back="/welcome" />
      <h1 className="mt-2 mb-0 text-[28px] font-bold text-[#1f2d3d]">من يستخدم المنصة؟</h1>
      <p className="m-0 mb-1.5 text-sm text-[#5b6878]">اختاري نوع الحساب لتبدأ</p>

      {ROLES.map((r) => (
        <button
          key={r.id}
          type="button"
          aria-pressed={role === r.id}
          onClick={() => setRole(r.id)}
          className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border p-4 text-right transition ${
            role === r.id
              ? 'border-[#4376ad] bg-[#dce8f5]/50'
              : 'border-[#e1e7ef] bg-white hover:border-[#4376ad]/50'
          }`}
        >
          <span className="flex flex-col gap-1">
            <b className="text-base font-bold text-[#1f2d3d]">{r.title}</b>
            <small className="text-[13px] text-[#5b6878]">{r.desc}</small>
          </span>
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#dce8f5] text-lg font-bold text-[#2f5a8a]"
            aria-hidden="true"
          >
            {r.letter}
          </span>
        </button>
      ))}

      <div className="flex-1" />

      <button
        type="button"
        onClick={() => navigate('/signup', { state: { role } })}
        className="w-full cursor-pointer rounded-2xl bg-[#4376ad] px-4 py-3.5 text-base font-bold text-white transition hover:bg-[#2f5a8a]"
      >
        متابعة
      </button>
    </Shell>
  )
}

export function SignUp() {
  const navigate = useNavigate()
  const role = useLocation().state?.role ?? 'parent'
  const { field, submit, fill } = useForm({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirm: '',
  })

  const onSubmit = submit((values) => {
    registerUser({ ...values, role })
    navigate(role === 'parent' ? '/guardian' : homeFor(role))
  })

  const fillDemo = () => {
    const demo = DEMO[role] ?? DEMO.parent
    fill({
      name: demo.name,
      email: demo.email,
      phone: demo.phone,
      password: demo.password,
      confirm: demo.confirm,
    })
  }

  return (
    <Shell onSubmit={onSubmit}>
      <Header title="إنشاء حساب" back="/account-type" />
      <Field label="الاسم" placeholder="اكتب اسمك" autoComplete="name" {...field('name')} />
      <Field
        label="البريد الإلكتروني"
        type="email"
        placeholder="name@example.com"
        autoComplete="email"
        dir="ltr"
        {...field('email')}
      />
      <Field
        label="رقم الهاتف"
        type="tel"
        placeholder="اكتب رقم هاتفك"
        autoComplete="tel"
        inputMode="numeric"
        {...field('phone')}
      />
      <Field
        label="كلمة المرور"
        type="password"
        placeholder="••••••••"
        autoComplete="new-password"
        {...field('password')}
      />
      <Field
        label="تأكيد كلمة المرور"
        type="password"
        placeholder="••••••••"
        autoComplete="new-password"
        {...field('confirm')}
      />

      <button
        type="button"
        onClick={fillDemo}
        className="w-full cursor-pointer rounded-2xl bg-transparent px-4 py-3 text-[15px] font-bold text-[#2f5a8a] transition hover:bg-[#dce8f5]/60"
      >
        ملء بيانات تجريبية
      </button>

      <div className="flex-1" />

      <button
        type="submit"
        className="w-full cursor-pointer rounded-2xl bg-[#4376ad] px-4 py-3.5 text-base font-bold text-white transition hover:bg-[#2f5a8a]"
      >
        إنشاء الحساب
      </button>
    </Shell>
  )
}