import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { validate } from '../utils/validation'

export const TAGLINE = 'خطوة بخطوة، بالسرعة اللي تناسب كل طفل'
export const HOME = '/welcome'

export function Logo({ size = 52, ring = '#4376ad' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="36" fill="none" stroke="#fff" strokeWidth="6" />
      <circle cx="50" cy="14" r="10" fill="#EE8E6E" stroke={ring} strokeWidth="4" />
      <circle cx="19" cy="68" r="10" fill="#fff" stroke={ring} strokeWidth="4" />
      <circle cx="81" cy="68" r="10" fill="#fff" stroke={ring} strokeWidth="4" />
      <circle cx="50" cy="50" r="16" fill="#F4C65E" />
    </svg>
  )
}

export function LogoTile() {
  return (
    <div className="flex h-[84px] w-[84px] items-center justify-center rounded-[24px] bg-[#4376ad]">
      <Logo />
    </div>
  )
}

// Page frame: the form column, plus a brand panel on wide screens.
export function Shell({ children, onSubmit }) {
  const Tag = onSubmit ? 'form' : 'main'
  return (
    <div className="grid min-h-dvh bg-[#f3f6fa] text-[#1f2d3d] md:grid-cols-2">
      <aside className="hidden flex-col items-center justify-center gap-4 bg-[#dce8f5] p-10 text-center md:flex" aria-hidden="true">
        <Logo size={120} />
        <h2 className="m-0 text-[34px] font-bold text-[#2f5a8a]">تواصُل</h2>
        <p className="m-0 max-w-[320px] text-base text-[#5b6878]">{TAGLINE}</p>
      </aside>
      <Tag
        className="mx-auto flex min-h-dvh w-full max-w-[440px] flex-col gap-3.5 px-5 pt-6 pb-8"
        onSubmit={onSubmit}
        noValidate={onSubmit ? true : undefined}
      >
        {children}
      </Tag>
    </div>
  )
}

// `back` is the parent page. Always navigate there so the arrow reliably leaves the screen.
// `onClick` replaces that navigation. `withText` shows "رجوع" beside the arrow.
export function BackButton({ back = '/welcome', onClick, withText }) {
  const navigate = useNavigate()
  const goBack = () => navigate(back)
  return (
    <button
      type="button"
      className={
        withText
          ? 'inline-flex cursor-pointer items-center gap-1.5 border-0 bg-transparent p-1.5 text-[15px] font-bold text-[#2f5a8a]'
          : 'inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[14px] border border-[#e1e7ef] bg-white text-[#1f2d3d] transition hover:border-[#4376ad]'
      }
      aria-label={withText ? undefined : 'رجوع'}
      onClick={onClick ?? goBack}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
      {withText && 'رجوع'}
    </button>
  )
}

export function Header({ title, back }) {
  return (
    <div className="mb-1 flex items-center gap-3">
      <BackButton back={back} />
      <h1 className="m-0 text-xl font-bold text-[#1f2d3d]">{title}</h1>
    </div>
  )
}

export function Field({ label, error, ...input }) {
  return (
    <>
      <label className="flex flex-col gap-2 font-bold text-[#1f2d3d]">
        <span className="text-[15px] font-bold">{label}</span>
        <input
          aria-invalid={!!error}
          className={`w-full rounded-2xl border bg-white px-4 py-3.5 text-base font-normal text-[#1f2d3d] outline-none transition placeholder:text-[#5b6878]/60 ${
            error
              ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
              : 'border-[#e1e7ef] focus:border-[#4376ad] focus:ring-2 focus:ring-[#4376ad]/20'
          }`}
          {...input}
        />
      </label>
      {error && <p className="m-0 text-[13px] font-medium text-red-600" role="alert">{error}</p>}
    </>
  )
}

export function Photo({ src, alt, className = '' }) {
  // Background image so a missing file falls back to the soft colour instead of a broken icon.
  return <div className={`bg-[#dce8f5] bg-cover bg-center bg-no-repeat ${className}`} role="img" aria-label={alt} style={{ backgroundImage: `url(${src})` }} />
}

// Minimal form state: values, per-field errors after submit, and a submit guard.
export function useForm(initial) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const field = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (e) => setValues({ ...values, [name]: e.target.value }),
  })
  const submit = (onValid) => (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (!Object.keys(found).length) onValid(values)
  }
  const fill = (data) => {
    setValues((current) => ({ ...current, ...data }))
    setErrors({})
  }
  return { errors, field, submit, fill, values }
}