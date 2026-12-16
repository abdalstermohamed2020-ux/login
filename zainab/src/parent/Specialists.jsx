import { useState } from 'react'

const SPECIALISTS = [
  { id: 1, name: 'د. أحمد محمود الشناوي', role: 'أخصائي تخاطب واضطرابات النطق', place: 'مركز تواصل للتخاطب - المنصورة', experience: 8 },
  { id: 2, name: 'أ. سارة عبد الرحمن', role: 'أخصائية تنمية مهارات وتوحد', place: 'مركز خطوة لتأهيل الأطفال - القاهرة', experience: 6 },
  { id: 3, name: 'د. محمد طارق العقاد', role: 'أخصائي تعديل سلوك', place: 'عيادات النور التخصصية - الجيزة', experience: 10 },
  { id: 4, name: 'أ. ندى هشام فوزي', role: 'أخصائية تخاطب وتأخر لغوي', place: 'مركز أمل الغد - الإسكندرية', experience: 5 },
  { id: 5, name: 'د. كريم عادل حسن', role: 'أخصائي تكامل حسي وحركي', place: 'مستشفى الأمل للأطفال - المنصورة', experience: 9 },
  { id: 6, name: 'أ. مريم سامي إبراهيم', role: 'أخصائية صعوبات تعلم وتخاطب', place: 'مركز بداية جديدة - طنطا', experience: 4 },
  { id: 7, name: 'د. عمر خالد السعيد', role: 'استشاري تخاطب وتأهيل سمعي', place: 'مركز الشروق الطبي - القاهرة', experience: 12 },
  { id: 8, name: 'أ. ياسمين مصطفى كامل', role: 'أخصائية تنمية مهارات', place: 'مركز رعاية الطفل - الزقازيق', experience: 7 },
  { id: 9, name: 'د. يوسف إبراهيم نصار', role: 'أخصائي تعديل سلوك وتوحد', place: 'عيادة توازن النفسية - الجيزة', experience: 8 },
  { id: 10, name: 'أ. هبة الله مجدي', role: 'أخصائية تخاطب ولغة', place: 'مركز إشراقة - المنصورة', experience: 6 },
  { id: 11, name: 'د. طارق حسن عبد الله', role: 'أخصائي نطق وكلام', place: 'مركز المستقبل للتأهيل - الإسكندرية', experience: 11 },
  { id: 12, name: 'أ. نورهان علي الدين', role: 'أخصائية تكامل حسي', place: 'مركز براعم - القاهرة', experience: 5 },
  { id: 13, name: 'د. محمود سعيد الجمل', role: 'أخصائي تعديل سلوك ومهارات اجتماعية', place: 'مركز الصفوة - دمياط', experience: 9 },
  { id: 14, name: 'أ. آية أشرف زكي', role: 'أخصائية تخاطب وتنمية مهارات', place: 'مركز خطوات صغيرة - المنصورة', experience: 4 },
  { id: 15, name: 'د. حسام الدين فتحي', role: 'استشاري نمو وتأهيل الأطفال', place: 'مستشفى السلام التخصصي - القاهرة', experience: 14 },
  { id: 16, name: 'أ. رنا وليد شوقي', role: 'أخصائية صعوبات تعلم', place: 'مركز رؤى لتنمية الطفل - الجيزة', experience: 6 },
  { id: 17, name: 'د. إسلام نبيل مراد', role: 'أخصائي تخاطب وتأهيل', place: 'مركز الحياة الطبي - بورسعيد', experience: 7 },
  { id: 18, name: 'أ. دينا شريف عوض', role: 'أخصائية تنمية مهارات وتوحد', place: 'مركز واحة الطفل - الإسكندرية', experience: 8 },
  { id: 19, name: 'د. مصطفى جمال الدين', role: 'أخصائي تعديل سلوك', place: 'عيادات الشفاء - طنطا', experience: 10 },
  { id: 20, name: 'أ. سلمى حسني بدر', role: 'أخصائية تخاطب وتواصل', place: 'مركز نبض الحياة - المنصورة', experience: 5 },
]

function normalizeArabic(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
}

function getInitials(name) {
  const cleaned = name.replace(/^(د\.|أ\.)\s*/, '').trim()
  return cleaned.charAt(0) || 'أ'
}

export function Specialists() {
  const [query, setQuery] = useState('')
  const [requestedIds, setRequestedIds] = useState({})

  const normalizedQuery = normalizeArabic(query)
  const filteredSpecialists = SPECIALISTS.filter((item) =>
    normalizeArabic(item.name).includes(normalizedQuery)
  )

  const toggleConnect = (id) => {
    setRequestedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="m-0 text-3xl font-bold text-[#1f2d3d] lg:text-[34px]">
            الأخصائيين على المنصة
          </h1>
          <p className="mt-2 mb-0 text-base text-[#5b6878]">
            تواصلي مع الأخصائي المناسب لمتابعة خطة طفلك
          </p>
        </div>
        <span className="rounded-full bg-[#dce8f5] px-4 py-1.5 text-sm font-bold text-[#2f5a8a]">
          {filteredSpecialists.length.toLocaleString('ar-EG')} أخصائي
        </span>
      </div>

      <div className="relative mb-6">
        <span
          className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-[#5b6878]"
          aria-hidden="true"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
        </span>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ابحثي باسم الأخصائي..."
          aria-label="بحث باسم الأخصائي"
          className="w-full rounded-2xl border border-[#e1e7ef] bg-white py-3.5 pr-12 pl-11 text-base text-[#1f2d3d] shadow-sm outline-none transition placeholder:text-[#5b6878]/70 focus:border-[#4376ad] focus:ring-2 focus:ring-[#4376ad]/20"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="مسح البحث"
            className="absolute top-1/2 left-3.5 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#f3f6fa] text-xs font-bold text-[#5b6878] transition hover:bg-[#dce8f5] hover:text-[#1f2d3d]"
          >
            ✕
          </button>
        )}
      </div>

      {filteredSpecialists.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center rounded-3xl border border-[#e1e7ef] bg-white p-10 text-center">
          <p className="m-0 text-lg font-bold text-[#1f2d3d]">مفيش أخصائي بالاسم ده</p>
          <p className="mt-1.5 mb-0 text-sm text-[#5b6878]">جربي تكتبي جزء تاني من الاسم</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3.5">
          {filteredSpecialists.map((spec) => {
            const isRequested = Boolean(requestedIds[spec.id])
            return (
              <div
                key={spec.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-[#e1e7ef] bg-white p-5 shadow-sm transition hover:border-[#4376ad]/60 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-4 sm:items-center">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#dce8f5] text-xl font-bold text-[#2f5a8a]">
                    {getInitials(spec.name)}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="m-0 text-lg font-bold text-[#1f2d3d]">{spec.name}</h2>
                      <span className="rounded-full bg-[#f3f6fa] px-3 py-0.5 text-xs font-bold text-[#4376ad]">
                        {spec.role}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-[#5b6878]">
                      <span className="flex items-center gap-1.5">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                        <span>{spec.place}</span>
                      </span>

                      <span className="flex items-center gap-1.5 font-medium text-[#2f5a8a]">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
                          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                        </svg>
                        <span>خبرة {spec.experience.toLocaleString('ar-EG')} سنوات</span>
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  dir="ltr"
                  onClick={() => toggleConnect(spec.id)}
                  className={`w-full shrink-0 cursor-pointer rounded-xl px-6 py-2.5 text-sm font-bold tracking-wide transition sm:w-auto sm:min-w-[130px] ${
                    isRequested
                      ? 'border border-[#4376ad] bg-[#dce8f5]/70 text-[#2f5a8a] hover:bg-[#dce8f5]'
                      : 'border border-transparent bg-[#4376ad] text-white hover:bg-[#2f5a8a]'
                  }`}
                >
                  {isRequested ? 'Request' : 'Connect'}
                </button>
              </div>
            )
          })}
        </div>
      )}
    </>
  )
}