import { useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { getChildren, saveChildProfile, setActiveChild } from '../utils/session'
import { Header, Shell, useForm } from '../components/ui'

const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
const THIS_YEAR = new Date().getFullYear()
const YEARS = Array.from({ length: 15 }, (_, i) => THIS_YEAR - i)
const DAYS = Array.from({ length: 31 }, (_, i) => i + 1)

function ageFromBirth(year, month, day) {
  const y = Number(year)
  const m = Number(month)
  const d = Number(day)
  if (!y || !m || !d) return null
  const born = new Date(y, m - 1, d)
  if (Number.isNaN(born.getTime())) return null
  const now = new Date()
  let age = now.getFullYear() - born.getFullYear()
  const monthDiff = now.getMonth() - born.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < born.getDate())) age -= 1
  return age
}

function isKidAge(age) {
  return age >= 4 && age <= 6
}

const AGE_GROUPS = [
  { id: '4-6', label: '٤ - ٦ سنين', defaultAge: 5, min: 4, max: 6 },
  { id: '7-10', label: '٧ - ١٠ سنين', defaultAge: 8, min: 7, max: 10 },
]

const NEED_OPTIONS = [
  { id: 'speech', label: 'صعوبة كلام' },
  { id: 'autism', label: 'توحد' },
  { id: 'both', label: 'الاتنين' },
]

const NEED_LABELS = {
  speech: 'صعوبة كلام',
  autism: 'توحد',
  both: 'كلام وتوحد',
}

function ChildAvatar({ gender = 'boy', size = 44 }) {
  const isGirl = gender === 'girl'
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" aria-hidden="true">
      <circle cx="28" cy="28" r="27" fill={isGirl ? '#FCE1D6' : '#DCE8F5'} />
      {isGirl && (
        <>
          <circle cx="13" cy="22" r="6" fill="#5B4B7A" />
          <circle cx="43" cy="22" r="6" fill="#5B4B7A" />
        </>
      )}
      <circle cx="28" cy="31" r="16" fill="#F8D2B8" />
      <path
        d="M12 25c0-10 7-15 16-15s16 5 16 15c-5-3-27-3-32 0z"
        fill={isGirl ? '#5B4B7A' : '#24384D'}
      />
      <circle cx="22" cy="31" r="2" fill="#1F2D3D" />
      <circle cx="34" cy="31" r="2" fill="#1F2D3D" />
      <path d="M23 38c3 3 7 3 10 0" fill="none" stroke="#E07B5F" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  )
}

export function Guardian() {
  const navigate = useNavigate()
  const [kids, setKids] = useState(() => getChildren())
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [savedChild, setSavedChild] = useState(null)

  const [gender, setGender] = useState('boy')
  const [focus, setFocus] = useState('both')
  const nameInputRef = useRef(null)

  const { errors, field, submit, fill, values } = useForm({
    childName: '',
    day: '',
    month: '',
    year: '',
    notes: '',
  })

  const bind = (name) => {
    const { error, ...rest } = field(name)
    return { ...rest, 'aria-invalid': !!error }
  }

  useEffect(() => {
    if (!isAddOpen) return undefined
    const timer = setTimeout(() => nameInputRef.current?.focus(), 60)
    return () => clearTimeout(timer)
  }, [isAddOpen])

  useEffect(() => {
    if (!isAddOpen) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsAddOpen(false)
        fill({ childName: '', day: '', month: '', year: '', notes: '' })
        setGender('boy')
        setFocus('both')
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isAddOpen])

  const select = (name, label, options) => (
    <div className="relative">
      <select
        aria-label={label}
        className="w-full cursor-pointer appearance-none rounded-2xl border border-[#e1e7ef] bg-white py-3 pr-3.5 pl-8 text-[15px] font-medium text-[#1f2d3d] outline-none transition focus:border-[#4376ad] focus:ring-2 focus:ring-[#4376ad]/20 aria-[invalid=true]:border-red-500"
        {...bind(name)}
      >
        <option value="">{label}</option>
        {options}
      </select>
      <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#5b6878]" aria-hidden="true">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </span>
    </div>
  )

  const previewAge = ageFromBirth(values.year, values.month, values.day)

  const clearForm = () => {
    fill({ childName: '', day: '', month: '', year: '', notes: '' })
    setGender('boy')
    setFocus('both')
  }

  const closeAddModal = () => {
    setIsAddOpen(false)
    clearForm()
  }

  const setQuickAge = (targetAge) => {
    const targetYear = String(THIS_YEAR - targetAge)
    fill({
      day: values.day || '1',
      month: values.month || '1',
      year: targetYear,
    })
  }

  const onSaveChild = submit((formValues) => {
    const age = ageFromBirth(formValues.year, formValues.month, formValues.day)
    const matchedGroup = AGE_GROUPS.find((g) => age != null && age >= g.min && age <= g.max)
    const updated = saveChildProfile({
      childName: formValues.childName.trim(),
      birth: { day: formValues.day, month: formValues.month, year: formValues.year },
      age,
      ageGroup: matchedGroup?.id || null,
      gender,
      focus,
      notes: formValues.notes.trim(),
    })
    const list = updated.children || getChildren()
    setKids(list)
    const newest = list[list.length - 1] || null
    if (newest) setActiveChild(newest)
    closeAddModal()
    if (newest) setSavedChild(newest)
  })

  const fillDemoKid = () => {
    const born = new Date()
    born.setFullYear(born.getFullYear() - 5)
    fill({
      childName: kids.length ? `طفل ${kids.length + 1}` : 'يوسف',
      day: String(born.getDate()),
      month: String(born.getMonth() + 1),
      year: String(born.getFullYear()),
      notes: 'بيتوتر من الأصوات العالية وبيحب الألعاب الهادية',
    })
    setGender('boy')
    setFocus('both')
  }

  const hasQuestionnaire = (child) =>
    !child?.id || Boolean(localStorage.getItem(`tawasol_questionnaire_${child.id}`))

  const openChildProgress = (child) => {
    setActiveChild(child)
    if (!hasQuestionnaire(child)) {
      navigate('/questionnaire', { state: { childId: child.id, childName: child.childName } })
      return
    }
    navigate('/parent/progress')
  }

  const startChildQuestionnaire = () => {
    if (!savedChild) return
    setActiveChild(savedChild)
    const target = savedChild
    setSavedChild(null)
    navigate('/questionnaire', { state: { childId: target.id, childName: target.childName } })
  }

  const addChildBox = (
    <button
      type="button"
      onClick={() => setIsAddOpen(true)}
      aria-label="إضافة طفل"
      className={`group flex min-h-[260px] cursor-pointer flex-col items-center justify-center gap-4 rounded-[28px] border-2 border-dashed border-emerald-500/50 bg-emerald-400/12 p-8 text-emerald-700 backdrop-blur-sm transition-all duration-300 hover:scale-[1.01] hover:border-emerald-500 hover:bg-emerald-400/20 active:scale-[0.99] lg:min-h-[290px] ${
        kids.length === 0 ? 'w-full max-w-[340px]' : 'w-full'
      }`}
    >
      <span className="flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-500/15 text-emerald-700 transition-transform duration-200 group-hover:scale-110">
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </span>
      <span className="text-xl font-bold">إضافة طفل</span>
    </button>
  )

  return (
    <>
      <div className="mb-8">
        <h1 className="m-0 text-3xl font-bold text-[#1f2d3d] lg:text-[34px]">لوحة ولي الأمر</h1>
        <p className="mt-2 mb-0 text-base text-[#5b6878]">
          أضيفي بيانات طفلك واضغطي على الكارت لمتابعة مستواه
        </p>
      </div>

      {kids.length === 0 ? (
        <div className="flex flex-1 items-center justify-center">{addChildBox}</div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {addChildBox}

          {kids.map((k) => {
            const ready = hasQuestionnaire(k)
            return (
              <button
                key={k.id || `${k.childName}-${k.age}`}
                type="button"
                onClick={() => openChildProgress(k)}
                className="group flex min-h-[260px] w-full cursor-pointer flex-col justify-between rounded-[28px] border border-[#e1e7ef] bg-white p-7 text-right shadow-sm transition hover:-translate-y-0.5 hover:border-[#4376ad] hover:shadow-md active:scale-[0.99] lg:min-h-[290px]"
              >
                <div className="flex w-full items-start justify-between gap-2">
                  <ChildAvatar gender={k.gender || 'boy'} size={60} />
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="rounded-full bg-[#f3f6fa] px-3.5 py-1 text-xs font-bold text-[#5b6878]">
                      {k.age != null ? `${Number(k.age).toLocaleString('ar-EG')} سنوات` : 'طفل'}
                    </span>
                    {k.focus && NEED_LABELS[k.focus] && (
                      <span className="rounded-full bg-[#dce8f5] px-3 py-1 text-xs font-bold text-[#2f5a8a]">
                        {NEED_LABELS[k.focus]}
                      </span>
                    )}
                  </div>
                </div>
                <div className="w-full">
                  <h3 className="m-0 text-2xl font-bold text-[#1f2d3d]">{k.childName}</h3>
                  <p className="mt-1.5 mb-3 line-clamp-2 text-sm text-[#5b6878]">
                    {k.notes ? k.notes : 'مسجل في حسابك'}
                  </p>
                  <div className="flex items-center justify-between border-t border-[#f3f6fa] pt-3 text-xs font-bold text-[#4376ad]">
                    <span>{ready ? 'متابعة مستوى التقدم' : 'استكمال التقييم المبدئي'}</span>
                    <span className="transition-transform group-hover:-translate-x-1">←</span>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      )}

      <div
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${
          isAddOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!isAddOpen}
      >
        <div
          onClick={closeAddModal}
          className="fixed inset-0 bg-slate-900/35 backdrop-blur-[2px] transition-opacity duration-300"
        />

        <form
          onSubmit={onSaveChild}
          noValidate
          className={`relative z-10 flex max-h-[90dvh] w-full max-w-[480px] flex-col gap-3.5 overflow-y-auto rounded-[28px] border border-[#e1e7ef] bg-white p-6 shadow-2xl transition-all duration-300 ease-out sm:p-7 ${
            isAddOpen ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-4 scale-95 opacity-0'
          }`}
        >
          <div className="flex items-center justify-between">
            <h2 className="m-0 text-xl font-bold text-[#1f2d3d]">إضافة طفل جديد</h2>
            <button
              type="button"
              onClick={closeAddModal}
              aria-label="إغلاق"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#e1e7ef] bg-[#f8fafc] text-[#5b6878] transition hover:border-[#4376ad] hover:text-[#1f2d3d]"
            >
              ✕
            </button>
          </div>

          <p className="m-0 text-sm text-[#5b6878]">عشان نظبط المحتوى والأنشطة على سن طفلك</p>

          <label className="mt-1 flex flex-col gap-2 font-bold text-[#1f2d3d]">
            <span className="text-[15px]">اسم الطفل</span>
            <input
              ref={nameInputRef}
              placeholder="اكتب اسم طفلك"
              className="w-full rounded-2xl border border-[#e1e7ef] bg-white px-4 py-3 text-base font-normal text-[#1f2d3d] outline-none transition placeholder:text-[#5b6878]/60 focus:border-[#4376ad] focus:ring-2 focus:ring-[#4376ad]/20 aria-[invalid=true]:border-red-500"
              {...bind('childName')}
            />
          </label>

          <div>
            <div className="mb-2 text-[15px] font-bold text-[#1f2d3d]">نوع الطفل</div>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { id: 'boy', label: 'ولد' },
                { id: 'girl', label: 'بنت' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={gender === item.id}
                  onClick={() => setGender(item.id)}
                  className={`flex cursor-pointer items-center justify-center gap-2.5 rounded-2xl border px-3 py-2.5 text-[15px] font-bold transition ${
                    gender === item.id
                      ? 'border-[#4376ad] bg-[#dce8f5]/70 text-[#2f5a8a]'
                      : 'border-[#e1e7ef] bg-white text-[#5b6878] hover:border-[#4376ad]/50'
                  }`}
                >
                  <ChildAvatar gender={item.id} size={32} />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2 text-[15px] font-bold text-[#1f2d3d]">التركيز الأساسي</div>
            <div className="grid grid-cols-3 gap-2">
              {NEED_OPTIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={focus === item.id}
                  onClick={() => setFocus(item.id)}
                  className={`cursor-pointer rounded-2xl border px-2.5 py-2.5 text-[13.5px] font-bold transition ${
                    focus === item.id
                      ? 'border-[#4376ad] bg-[#dce8f5] text-[#2f5a8a]'
                      : 'border-[#e1e7ef] bg-white text-[#5b6878] hover:border-[#4376ad]/50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[15px] font-bold text-[#1f2d3d]">تاريخ الميلاد</span>
              <div className="flex items-center gap-1.5">
                {AGE_GROUPS.map((group) => {
                  const isSelected = previewAge != null && previewAge >= group.min && previewAge <= group.max
                  return (
                    <button
                      key={group.id}
                      type="button"
                      onClick={() => setQuickAge(group.defaultAge)}
                      className={`cursor-pointer rounded-xl border px-3 py-1 text-xs font-bold transition ${
                        isSelected
                          ? 'border-[#4376ad] bg-[#dce8f5] text-[#2f5a8a]'
                          : 'border-[#e1e7ef] bg-[#f8fafc] text-[#5b6878] hover:border-[#4376ad]/50'
                      }`}
                    >
                      {group.label}
                    </button>
                  )
                })}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {select('day', 'اليوم', DAYS.map((d) => <option key={d} value={d}>{d}</option>))}
              {select('month', 'الشهر', MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>))}
              {select('year', 'السنة', YEARS.map((y) => <option key={y} value={y}>{y}</option>))}
            </div>
          </div>

          {previewAge != null && (
            <p className="m-0 text-center text-sm text-[#5b6878]">
              سن الطفل حوالي {previewAge.toLocaleString('ar-EG')} سنة
              {previewAge >= 4 && previewAge <= 6
                ? ' — فئة ٤ - ٦ سنين'
                : previewAge >= 7 && previewAge <= 10
                  ? ' — فئة ٧ - ١٠ سنين'
                  : ''}
            </p>
          )}

          <label className="flex flex-col gap-1.5 font-bold text-[#1f2d3d]">
            <span className="text-[15px]">ملاحظة للأخصائي</span>
            <textarea
              rows={2}
              required
              placeholder="مثلاً: بيتوتر من الأصوات العالية أو بيحب الألعاب الهادية"
              className="w-full resize-none rounded-2xl border border-[#e1e7ef] bg-white px-4 py-2.5 text-sm font-normal text-[#1f2d3d] outline-none transition placeholder:text-[#5b6878]/60 focus:border-[#4376ad] focus:ring-2 focus:ring-[#4376ad]/20 aria-[invalid=true]:border-red-500"
              {...bind('notes')}
            />
          </label>

          {Object.keys(errors).length > 0 && (
            <p className="m-0 rounded-xl bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700" role="alert">
              اكتب اسم الطفل وتاريخ الميلاد وملاحظة للأخصائي
            </p>
          )}

          {import.meta.env.DEV && (
            <button
              type="button"
              onClick={fillDemoKid}
              className="w-full cursor-pointer rounded-2xl bg-transparent px-4 py-2 text-sm font-bold text-[#2f5a8a] transition hover:bg-[#dce8f5]/60"
            >
              ملء بيانات طفل ٥ سنوات
            </button>
          )}

          <div className="mt-1 flex gap-2.5">
            <button
              type="button"
              onClick={closeAddModal}
              className="flex-1 cursor-pointer rounded-2xl border border-[#e1e7ef] bg-white px-4 py-3 text-[15px] font-bold text-[#5b6878] transition hover:bg-[#f3f6fa]"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="flex-1 cursor-pointer rounded-2xl bg-[#4376ad] px-4 py-3 text-[15px] font-bold text-white transition hover:bg-[#2f5a8a]"
            >
              حفظ الطفل
            </button>
          </div>
        </form>
      </div>

      <div
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${
          savedChild ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!savedChild}
      >
        <div className="fixed inset-0 bg-slate-900/35 backdrop-blur-[2px] transition-opacity duration-300" />

        <div
          className={`relative z-10 flex w-full max-w-[420px] flex-col items-center gap-3.5 rounded-[28px] border border-[#e1e7ef] bg-white p-7 text-center shadow-2xl transition-all duration-300 ease-out ${
            savedChild ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-4 scale-95 opacity-0'
          }`}
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-2xl font-bold text-emerald-700">
            ✓
          </span>
          <h2 className="m-0 text-xl font-bold text-[#1f2d3d]">
            تم حفظ بيانات {savedChild?.childName} بنجاح
          </h2>
          <p className="m-0 text-sm leading-relaxed text-[#5b6878]">
            خطوة أخيرة: جاوبي على استبيان التقييم المبدئي لـ {savedChild?.childName} عشان نجهز له الداش بورد والمسار المناسب لفئته.
          </p>
          <div className="mt-2 flex w-full flex-col gap-2.5">
            <button
              type="button"
              onClick={startChildQuestionnaire}
              className="w-full cursor-pointer rounded-2xl bg-[#4376ad] px-4 py-3.5 text-[15px] font-bold text-white transition hover:bg-[#2f5a8a]"
            >
              بدء استبيان {savedChild?.childName}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export function ChildPick() {
  const navigate = useNavigate()
  const kids = getChildren()
  if (!kids.length) {
    return <Navigate to="/guardian" replace />
  }
  const openChild = (child) => {
    setActiveChild(child)
    navigate(isKidAge(child.age) ? '/kid' : '/welcome', { replace: true })
  }
  return (
    <Shell>
      <Header title="اختاري الطفل" back="/guardian" />
      <h1 className="mt-4 mb-0 text-center text-[28px] font-bold text-[#1f2d3d]">مين هيلعب دلوقتي؟</h1>
      <p className="m-0 mb-5 text-center text-sm text-[#5b6878]">اختاري صفحة مين طفل عايزة تدخلي عليها</p>
      <div className="flex flex-col gap-3">
        {kids.map((k) => (
          <button
            key={k.id || `${k.childName}-${k.age}`}
            type="button"
            onClick={() => openChild(k)}
            className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[#e1e7ef] bg-white p-4 text-right transition hover:border-[#4376ad]/60 hover:bg-[#dce8f5]/30"
          >
            <span className="flex flex-col gap-1">
              <b className="text-base font-bold text-[#1f2d3d]">{k.childName}</b>
              <small className="text-[13px] text-[#5b6878]">
                {k.age != null ? `سن حوالي ${Number(k.age).toLocaleString('ar-EG')} سنة` : 'من غير سن محدد'}
                {isKidAge(k.age) ? ' · مساحة الألعاب' : ''}
              </small>
            </span>
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#dce8f5] text-lg font-bold text-[#2f5a8a]"
              aria-hidden="true"
            >
              {(k.childName || 'ط').trim().charAt(0)}
            </span>
          </button>
        ))}
      </div>
      <div className="flex-1" />
      <button
        type="button"
        onClick={() => navigate('/guardian')}
        className="w-full cursor-pointer rounded-2xl border-2 border-[#4376ad] bg-transparent px-4 py-3 text-base font-bold text-[#2f5a8a] transition hover:bg-[#dce8f5]/50"
      >
        إضافة طفل كمان
      </button>
    </Shell>
  )
}