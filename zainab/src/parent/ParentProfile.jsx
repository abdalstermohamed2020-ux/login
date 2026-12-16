import { useState } from 'react'
import { getChildren, getSession } from '../utils/session'

const PROFILE_KEY = 'tawasol_parent_profile'

const RELATIONS = [
  { id: 'mother', label: 'الأم' },
  { id: 'father', label: 'الأب' },
  { id: 'guardian', label: 'ولي أمر آخر' },
]

const CONTACT_TIMES = [
  { id: 'morning', label: 'صباحاً (٩ ص - ١ م)' },
  { id: 'afternoon', label: 'ظهراً (١ م - ٥ م)' },
  { id: 'evening', label: 'مساءً (٥ م - ٩ م)' },
]

const CONTACT_METHODS = [
  { id: 'whatsapp', label: 'واتساب' },
  { id: 'phone', label: 'مكالمة هاتفية' },
  { id: 'platform', label: 'رسائل المنصة' },
]

function loadParentProfile(session) {
  let saved = {}
  try {
    saved = JSON.parse(localStorage.getItem(PROFILE_KEY) || '{}')
  } catch {
    saved = {}
  }

  return {
    name: saved.name ?? session?.name ?? '',
    email: saved.email ?? session?.email ?? '',
    phone: saved.phone ?? session?.phone ?? '',
    relation: saved.relation ?? 'mother',
    city: saved.city ?? '',
    altPhone: saved.altPhone ?? '',
    preferredTime: saved.preferredTime ?? 'evening',
    preferredMethod: saved.preferredMethod ?? 'whatsapp',
    bio: saved.bio ?? '',
  }
}

export function ParentProfile() {
  const session = getSession()
  const kids = getChildren()

  const [form, setForm] = useState(() => loadParentProfile(session))
  const [error, setError] = useState('')
  const [savedSuccess, setSavedSuccess] = useState(false)

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setError('')
    setSavedSuccess(false)
  }

  const handleSave = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      setError('من فضلك اكتب الاسم والبريد الإلكتروني ورقم الهاتف')
      return
    }

    const cleaned = {
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      city: form.city.trim(),
      altPhone: form.altPhone.trim(),
      bio: form.bio.trim(),
    }

    localStorage.setItem(PROFILE_KEY, JSON.stringify(cleaned))
    setForm(cleaned)
    setSavedSuccess(true)
  }

  const initialLetter = (form.name || 'و').trim().charAt(0)
  const relationLabel = RELATIONS.find((r) => r.id === form.relation)?.label || 'ولي أمر'

  return (
    <>
      <div className="mb-7">
        <h1 className="m-0 text-3xl font-bold text-[#1f2d3d] lg:text-[34px]">الملف الشخصي</h1>
        <p className="mt-2 mb-0 text-base text-[#5b6878]">
          بيانات حسابك ومعلومات التواصل اللي بتظهر للأخصائي عند المتابعة
        </p>
      </div>

      {/* كارت الملخص العلوي */}
      <div className="mb-6 flex flex-col justify-between gap-4 rounded-[28px] border border-[#e1e7ef] bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-7">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#dce8f5] text-2xl font-bold text-[#2f5a8a]">
            {initialLetter}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="m-0 text-xl font-bold text-[#1f2d3d]">{form.name || 'ولي الأمر'}</h2>
              <span className="rounded-full bg-[#dce8f5] px-3 py-0.5 text-xs font-bold text-[#2f5a8a]">
                {relationLabel}
              </span>
            </div>
            <p className="mt-1 mb-0 text-sm text-[#5b6878]" dir="ltr">
              {form.email || 'لم يتم إضافة بريد إلكتروني'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-center">
          <div className="rounded-2xl bg-[#f3f6fa] px-4 py-2.5 text-center">
            <div className="text-lg font-bold text-[#4376ad]">
              {kids.length.toLocaleString('ar-EG')}
            </div>
            <div className="text-xs font-medium text-[#5b6878]">أطفال مسجلين</div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSave} noValidate className="flex flex-col gap-6">
        {/* القسم الأول: بيانات التسجيل الأساسية */}
        <section className="rounded-[28px] border border-[#e1e7ef] bg-white p-6 shadow-sm sm:p-7">
          <h3 className="m-0 mb-1 text-lg font-bold text-[#1f2d3d]">بيانات الحساب الأساسية</h3>
          <p className="m-0 mb-5 text-sm text-[#5b6878]">البيانات اللي سجّلت بيها على المنصة</p>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <label className="flex flex-col gap-2 font-bold text-[#1f2d3d]">
              <span className="text-sm">الاسم بالكامل</span>
              <input
                type="text"
                value={form.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="اكتب اسمك"
                className="w-full rounded-2xl border border-[#e1e7ef] bg-white px-4 py-3 text-[15px] font-normal text-[#1f2d3d] outline-none transition focus:border-[#4376ad] focus:ring-2 focus:ring-[#4376ad]/20"
              />
            </label>

            <label className="flex flex-col gap-2 font-bold text-[#1f2d3d]">
              <span className="text-sm">البريد الإلكتروني</span>
              <input
                type="email"
                dir="ltr"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="name@example.com"
                className="w-full rounded-2xl border border-[#e1e7ef] bg-white px-4 py-3 text-right text-[15px] font-normal text-[#1f2d3d] outline-none transition focus:border-[#4376ad] focus:ring-2 focus:ring-[#4376ad]/20"
              />
            </label>

            <label className="flex flex-col gap-2 font-bold text-[#1f2d3d]">
              <span className="text-sm">رقم الهاتف الأساسي</span>
              <input
                type="tel"
                inputMode="numeric"
                value={form.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                placeholder="01xxxxxxxxx"
                className="w-full rounded-2xl border border-[#e1e7ef] bg-white px-4 py-3 text-[15px] font-normal text-[#1f2d3d] outline-none transition focus:border-[#4376ad] focus:ring-2 focus:ring-[#4376ad]/20"
              />
            </label>

            <label className="flex flex-col gap-2 font-bold text-[#1f2d3d]">
              <span className="text-sm">
                رقم طوارئ / تواصل بديل <span className="font-normal text-[#5b6878]">(اختياري)</span>
              </span>
              <input
                type="tel"
                inputMode="numeric"
                value={form.altPhone}
                onChange={(e) => handleChange('altPhone', e.target.value)}
                placeholder="رقم شخص آخر للرجوع إليه"
                className="w-full rounded-2xl border border-[#e1e7ef] bg-white px-4 py-3 text-[15px] font-normal text-[#1f2d3d] outline-none transition focus:border-[#4376ad] focus:ring-2 focus:ring-[#4376ad]/20"
              />
            </label>
          </div>
        </section>

        {/* القسم الثاني: معلومات إضافية */}
        <section className="rounded-[28px] border border-[#e1e7ef] bg-white p-6 shadow-sm sm:p-7">
          <h3 className="m-0 mb-1 text-lg font-bold text-[#1f2d3d]">معلومات إضافية</h3>
          <p className="m-0 mb-5 text-sm text-[#5b6878]">
            تساعدنا نرشحلك أقرب أخصائيين ونظبط مواعيد المتابعة
          </p>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <div className="mb-2 text-sm font-bold text-[#1f2d3d]">صلة القرابة بالطفل</div>
              <div className="grid grid-cols-3 gap-2">
                {RELATIONS.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    aria-pressed={form.relation === rel.id}
                    onClick={() => handleChange('relation', rel.id)}
                    className={`cursor-pointer rounded-2xl border px-3 py-2.5 text-sm font-bold transition ${
                      form.relation === rel.id
                        ? 'border-[#4376ad] bg-[#dce8f5] text-[#2f5a8a]'
                        : 'border-[#e1e7ef] bg-white text-[#5b6878] hover:border-[#4376ad]/50'
                    }`}
                  >
                    {rel.label}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex flex-col gap-2 font-bold text-[#1f2d3d]">
              <span className="text-sm">المحافظة / المدينة</span>
              <input
                type="text"
                value={form.city}
                onChange={(e) => handleChange('city', e.target.value)}
                placeholder="مثلاً: الدقهلية - المنصورة"
                className="w-full rounded-2xl border border-[#e1e7ef] bg-white px-4 py-3 text-[15px] font-normal text-[#1f2d3d] outline-none transition focus:border-[#4376ad] focus:ring-2 focus:ring-[#4376ad]/20"
              />
            </label>

            <div>
              <div className="mb-2 text-sm font-bold text-[#1f2d3d]">وسيلة التواصل المفضلة</div>
              <div className="grid grid-cols-3 gap-2">
                {CONTACT_METHODS.map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    aria-pressed={form.preferredMethod === method.id}
                    onClick={() => handleChange('preferredMethod', method.id)}
                    className={`cursor-pointer rounded-2xl border px-2.5 py-2.5 text-xs font-bold transition sm:text-sm ${
                      form.preferredMethod === method.id
                        ? 'border-[#4376ad] bg-[#dce8f5] text-[#2f5a8a]'
                        : 'border-[#e1e7ef] bg-white text-[#5b6878] hover:border-[#4376ad]/50'
                    }`}
                  >
                    {method.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 text-sm font-bold text-[#1f2d3d]">الوقت المناسب للتواصل</div>
              <div className="grid grid-cols-3 gap-2">
                {CONTACT_TIMES.map((slot) => (
                  <button
                    key={slot.id}
                    type="button"
                    aria-pressed={form.preferredTime === slot.id}
                    onClick={() => handleChange('preferredTime', slot.id)}
                    className={`cursor-pointer rounded-2xl border px-2 py-2.5 text-xs font-bold transition ${
                      form.preferredTime === slot.id
                        ? 'border-[#4376ad] bg-[#dce8f5] text-[#2f5a8a]'
                        : 'border-[#e1e7ef] bg-white text-[#5b6878] hover:border-[#4376ad]/50'
                    }`}
                  >
                    {slot.label}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex flex-col gap-2 font-bold text-[#1f2d3d] md:col-span-2">
              <span className="text-sm">
                نبذة أو ملاحظات عامة <span className="font-normal text-[#5b6878]">(اختياري)</span>
              </span>
              <textarea
                rows={3}
                value={form.bio}
                onChange={(e) => handleChange('bio', e.target.value)}
                placeholder="أي تفاصيل تحبي تشاركيها مع الأخصائي عن روتين البيت أو طبيعة المتابعة"
                className="w-full resize-none rounded-2xl border border-[#e1e7ef] bg-white px-4 py-3 text-sm font-normal text-[#1f2d3d] outline-none transition placeholder:text-[#5b6878]/60 focus:border-[#4376ad] focus:ring-2 focus:ring-[#4376ad]/20"
              />
            </label>
          </div>
        </section>

        {error && (
          <p className="m-0 rounded-2xl bg-red-50 px-4 py-3 text-sm font-bold text-red-700" role="alert">
            {error}
          </p>
        )}

        {savedSuccess && (
          <div className="flex items-center gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-800">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs text-white">
              ✓
            </span>
            <span>تم حفظ بيانات ملفك الشخصي بنجاح</span>
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            className="w-full cursor-pointer rounded-2xl bg-[#4376ad] px-8 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-[#2f5a8a] sm:w-auto"
          >
            حفظ التعديلات
          </button>
        </div>
      </form>
    </>
  )
}