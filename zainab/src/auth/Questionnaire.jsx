import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { getChildren, setActiveChild } from '../utils/session'

const OPTIONS = ['أبداً', 'أحياناً', 'غالباً', 'دايماً']

const SECTIONS = [
  {
    id: 'communication',
    title: 'التواصل',
    subtitle: 'إزاي بيفهم ويتكلم مع اللي حواليه',
    questions: [
      { id: 'c1', text: 'بيفهم الكلام اللي بيتقال له من غير ما يتكرر؟' },
      { id: 'c2', text: 'بيرد لما حد يناديه باسمه؟' },
      { id: 'c3', text: 'بيحكي عن حاجة حصلت في يومه بكلام أو إشارة؟' },
      { id: 'c4', text: 'بيسأل أسئلة زي «ليه؟» و«إيه ده؟»', ageTag: '٤ لـ ٦ سنين' },
    ],
  },
  {
    id: 'social',
    title: 'التفاعل الاجتماعي',
    subtitle: 'إزاي بيتعامل مع الناس والأطفال',
    questions: [
      { id: 's1', text: 'بيبص في عين اللي بيكلمه؟' },
      { id: 's2', text: 'بيلعب مع أطفال تانيين ويشاركهم لعبه؟' },
      { id: 's3', text: 'بياخد باله لو حد حواليه زعلان؟' },
      { id: 's4', text: 'بيبدأ هو كلام أو لعب مع حد؟' },
    ],
  },
  {
    id: 'sensory',
    title: 'السلوك والحساسية الحسية',
    subtitle: 'إيه اللي بيضايقه أو بيتوتر منه',
    reverse: true,
    questions: [
      { id: 'b1', text: 'بيتضايق من الأصوات العالية أو الأماكن الزحمة؟' },
      { id: 'b2', text: 'بيرفض أكل معين بسبب قوامه أو ريحته؟' },
      { id: 'b3', text: 'بيعمل حركات متكررة زي الرفرفة أو اللف حول نفسه؟' },
      { id: 'b4', text: 'بيتوتر لو الروتين اتغيّر من غير سابق إنذار؟' },
    ],
  },
  {
    id: 'daily',
    title: 'المهارات اليومية',
    subtitle: 'إيه اللي بيعمله لوحده في يومه',
    questions: [
      { id: 'd1', text: 'بياكل ويلبس لوحده وبيجهّز حاجته؟', ageTag: '٧ لـ ١٠ سنين' },
      { id: 'd2', text: 'بيتحكم في دخول الحمام في النهار؟', ageTag: '٤ لـ ٦ سنين' },
      { id: 'd3', text: 'بينام في ميعاده من غير صراع؟' },
      { id: 'd4', text: 'بيتبع تعليمات من خطوتين ورا بعض؟' },
    ],
  },
]

const RESULTS = {
  low: {
    level: 'low',
    heading: 'طفلك يقدر يبدأ معانا',
    description: 'إجاباتك بتقول إن طفلك يقدر يبدأ بمسار التطبيق، وأخصائي هيتابع معاك أول جلسة.',
    suggestion: 'نبدأ بقسم التواصل، وأول نشاط في برنامج الطفل.',
    cta: 'ابدأ البرنامج',
  },
  medium: {
    level: 'medium',
    heading: 'محتاج خطة أقرب',
    description: 'إجاباتك بتقول إن طفلك محتاج خطة أسبوعية ومتابعة أقرب مع أخصائي، ويفضل ماشي على مسار التطبيق.',
    suggestion: 'نبدأ بالتواصل والتفاعل الاجتماعي، بخطة أسبوعية.',
    cta: 'احجز مع أخصائي',
  },
  high: {
    level: 'high',
    heading: 'محتاج متابعة مع أخصائي',
    description: 'إجاباتك بتقول إن طفلك محتاج متابعة أقرب لتحديد الخطة العلاجية.',
    suggestion: 'نبدأ بالتواصل والتفاعل الاجتماعي: انتباه مشترك ولعب تبادلي مع ولي الأمر.',
    cta: 'احجز مع أخصائي',
  },
}

function calculateLevel(answers) {
  let score = 0
  for (const sec of SECTIONS) {
    for (const q of sec.questions) {
      const idx = OPTIONS.indexOf(answers[q.id])
      if (idx === -1) continue
      score += sec.reverse ? idx : 3 - idx
    }
  }
  if (score <= 16) return 'low'
  if (score <= 32) return 'medium'
  return 'high'
}

export function Questionnaire() {
  const navigate = useNavigate()
  const location = useLocation()
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const [error, setError] = useState('')

  const kids = getChildren()
  const targetChild =
    kids.find((k) => k.id && k.id === location.state?.childId) ||
    kids[kids.length - 1] ||
    null
  const childName = location.state?.childName || targetChild?.childName || ''

  const currentSection = step >= 1 && step <= SECTIONS.length ? SECTIONS[step - 1] : null
  const resultLevel = calculateLevel(answers)
  const result = RESULTS[resultLevel]

  const handleSelect = (questionId, option) => {
    setAnswers((prev) => ({ ...prev, [questionId]: option }))
    setError('')
  }

  const handleNext = () => {
    const allAnswered = currentSection.questions.every((q) => answers[q.id])
    if (!allAnswered) {
      setError('من فضلك جاوب على كل الأسئلة قبل ما تكمل')
      return
    }

    if (step < SECTIONS.length) {
      setStep(step + 1)
    } else {
      const level = calculateLevel(answers)
      const payload = {
        childId: targetChild?.id || null,
        childName: childName || null,
        answers,
        level,
      }
      localStorage.setItem('tawasol_questionnaire', JSON.stringify(payload))
      if (targetChild?.id) {
        localStorage.setItem(`tawasol_questionnaire_${targetChild.id}`, JSON.stringify(payload))
      }
      setStep(SECTIONS.length + 1)
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleBack = () => {
    setError('')
    setStep((prev) => Math.max(0, prev - 1))
  }

  const handleFinish = () => {
    if (resultLevel !== 'low') {
      navigate('/parent/specialists')
      return
    }
    navigate('/child')
  }

  const handleViewReports = () => {
    if (targetChild) setActiveChild(targetChild)
    navigate('/parent/progress')
  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#F8F2E7] px-4 pt-6 pb-9 text-[#2B2D30]">
      <div className="mx-auto max-w-[440px]">
        {step === 0 && (
          <div className="flex flex-col items-center pt-3 text-center">
            <svg width="76" height="76" viewBox="0 0 80 80" className="mb-4">
              <circle cx="40" cy="40" r="8" fill="#F4C145" />
              <circle cx="40" cy="14" r="6" fill="#3E78B2" />
              <circle cx="58" cy="22" r="6" fill="#3E78B2" />
              <circle cx="66" cy="40" r="6" fill="#3E78B2" />
              <circle cx="58" cy="58" r="6" fill="#3E78B2" />
              <circle cx="40" cy="66" r="6" fill="#3E78B2" />
              <circle cx="22" cy="58" r="6" fill="#3E78B2" />
              <circle cx="14" cy="40" r="6" fill="#3E78B2" />
              <circle cx="22" cy="22" r="6" fill="#3E78B2" />
            </svg>

            <h1 className="m-0 mb-1.5 text-[28px] font-extrabold text-[#2B2D30]">قبل ما نبدأ</h1>
            <p className="m-0 mb-[22px] text-sm text-[#7A7670]">
              استبيان قصير عن {childName || 'طفلك'}، حوالي ٥ دقايق
            </p>

            <p className="m-0 mb-3.5 w-full text-right text-[15px] font-semibold leading-[1.6] text-[#3A3835]">
              جاوب على اللي بيحصل مع {childName || 'طفلك'} في أغلب الوقت، مش في يومه الحلو بس.
            </p>

            <div className="mb-5 w-full rounded-[18px] border border-[#EAE2D3] bg-[#FCF9F3] px-[18px] py-4 text-right text-sm leading-[1.7] text-[#4A4742]">
              أسئلة بتخص فئة السن بس. وإجاباتك بتحدد مستوى الأسئلة بتتظبط على سن
              طفلك: ٤ إلى ١٠ سنين، وفي الدعم والمسار.
            </div>

            <div className="mb-[22px] flex w-full flex-col gap-3">
              {SECTIONS.map((sec, index) => (
                <div key={sec.id} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#DCE8F5] text-sm font-bold text-[#3E78B2]">
                    {['١', '٢', '٣', '٤'][index]}
                  </span>
                  <span className="text-[15px] font-semibold text-[#3A3835]">{sec.title}</span>
                </div>
              ))}
            </div>

            <div className="mb-[22px] w-full rounded-[14px] bg-[#FCF0C8] px-4 py-3.5 text-right text-[13.5px] leading-[1.6] text-[#5C5028]">
              ده مش اختبار تشخيص. هدفه يعرف مستوى الدعم اللي طفلك محتاجه،
              والتشخيص بيفضل للأخصائي.
            </div>

            <button
              type="button"
              onClick={() => setStep(1)}
              className="w-full cursor-pointer rounded-2xl border-none bg-[#3E78B2] p-[15px] text-[17px] font-bold text-white transition hover:bg-[#336699]"
            >
              يلا نبدأ
            </button>

            <p className="mt-3 text-[12.5px] leading-[1.6] text-[#7A7670]">
              إجاباتك بتتحفظ في بروفايل {childName || 'الطفل'} وتظهر للأخصائي.
            </p>
          </div>
        )}

        {currentSection && (
          <div>
            <div className="mb-2.5 flex items-center justify-between">
              <button
                type="button"
                onClick={handleBack}
                className="flex cursor-pointer items-center gap-1.5 border-none bg-transparent p-0 text-base font-bold text-[#2B2D30]"
              >
                <span>رجوع</span>
                <span className="text-lg">→</span>
              </button>
              <span className="text-[13px] font-semibold text-[#7A7670]">
                القسم {['١', '٢', '٣', '٤'][step - 1]} من ٤
              </span>
            </div>

            <div className="mb-5 h-1 w-full overflow-hidden rounded bg-[#E5DEC9]">
              <div
                className="h-full rounded bg-[#3E78B2] transition-all duration-300"
                style={{ width: `${(step / SECTIONS.length) * 100}%` }}
              />
            </div>

            <div className="mb-[18px] text-right">
              <h2 className="m-0 mb-1 text-[26px] font-extrabold text-[#2B2D30]">{currentSection.title}</h2>
              <p className="m-0 text-sm text-[#7A7670]">{currentSection.subtitle}</p>
            </div>

            <div className="mb-[22px] flex flex-col gap-3.5">
              {currentSection.questions.map((q) => (
                <div key={q.id} className="rounded-[18px] border border-[#EDE6D8] bg-white p-4">
                  <div className="mb-3.5 flex items-start justify-between gap-2">
                    <p className="m-0 text-[15.5px] font-bold leading-[1.5] text-[#2B2D30]">{q.text}</p>
                    {q.ageTag && (
                      <span className="whitespace-nowrap rounded-xl bg-[#EFE9DD] px-2.5 py-1 text-[11.5px] font-semibold text-[#6E685F]">
                        {q.ageTag}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {OPTIONS.map((option) => {
                      const isSelected = answers[q.id] === option
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => handleSelect(q.id, option)}
                          className={`cursor-pointer rounded-xl border-none px-1 py-2.5 text-[13.5px] font-semibold transition ${
                            isSelected
                              ? 'bg-[#3E78B2] text-white'
                              : 'bg-[#EFE9DD] text-[#5C5852] hover:bg-[#E4DDD0]'
                          }`}
                        >
                          {option}
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>

            {error && (
              <p className="mb-3 text-center text-[13.5px] font-semibold text-[#C93B3B]">{error}</p>
            )}

            <button
              type="button"
              onClick={handleNext}
              className="w-full cursor-pointer rounded-2xl border-none bg-[#3E78B2] p-[15px] text-[17px] font-bold text-white transition hover:bg-[#336699]"
            >
              التالي
            </button>
          </div>
        )}

        {step === SECTIONS.length + 1 && (
          <div className="flex flex-col">
            <div className="mb-3 flex items-center justify-start">
              <button
                type="button"
                onClick={handleBack}
                className="flex cursor-pointer items-center gap-1.5 border-none bg-transparent p-0 text-base font-bold text-[#2B2D30]"
              >
                <span>رجوع</span>
                <span className="text-lg">→</span>
              </button>
            </div>

            <div className="mb-5 text-right">
              <h1 className="m-0 mb-1 text-[28px] font-extrabold text-[#2B2D30]">نتيجة أولية</h1>
              <p className="m-0 text-sm text-[#7A7670]">
                بناءً على إجاباتك في استبيان {childName || 'الطفل'}
              </p>
            </div>

            <div className="mb-4 rounded-[22px] border border-[#EDE6D8] bg-[#FCF9F3] p-5">
              {result.level === 'high' ? (
                <div className="mb-3 flex justify-center">
                  <span className="rounded-full bg-[#F3EFE6] px-5 py-2.5 text-center text-[20px] font-extrabold text-[#2B2D30]">
                    {result.heading}
                  </span>
                </div>
              ) : (
                <h2 className="m-0 mb-2 text-right text-[22px] font-extrabold text-[#2B2D30]">
                  {result.heading}
                </h2>
              )}

              <p
                className={`m-0 mb-4 text-[13.5px] leading-[1.7] text-[#6E685F] ${
                  result.level === 'high' ? 'text-center' : 'text-right'
                }`}
              >
                {result.description}
              </p>

              <div className="flex items-center gap-2">
                <span
                  className={`flex-1 rounded-xl py-2 text-center text-[13px] font-bold ${
                    result.level === 'low'
                      ? 'bg-[#DCE8F5] text-[#3E78B2]'
                      : 'bg-[#EFE9DD] text-[#7A7670]'
                  }`}
                >
                  منخفض
                </span>
                <span
                  className={`flex-1 rounded-xl py-2 text-center text-[13px] font-bold ${
                    result.level === 'medium'
                      ? 'bg-[#DCE8F5] text-[#3E78B2]'
                      : 'bg-[#EFE9DD] text-[#7A7670]'
                  }`}
                >
                  متوسط
                </span>
                <span className="h-9 w-[2px] shrink-0 bg-[#C48A18]" aria-hidden="true" />
                <span
                  className={`flex-1 rounded-xl py-2 text-center text-[13px] font-bold ${
                    result.level === 'high'
                      ? 'bg-[#DCE8F5] text-[#3E78B2]'
                      : 'bg-[#EFE9DD] text-[#7A7670]'
                  }`}
                >
                  عالي
                </span>
              </div>

              <div className="mt-1.5 flex justify-end pl-[18%]">
                <span className="text-[11px] font-bold text-[#C48A18]">حد نطاق التطبيق</span>
              </div>
            </div>

            <div className="mb-4 rounded-[18px] border border-[#EDE6D8] bg-[#FCF9F3] px-4 py-3.5 text-right">
              <p className="m-0 mb-1 text-xs font-semibold text-[#7A7670]">نقطة البداية المقترحة</p>
              <p className="m-0 text-[14.5px] font-bold leading-[1.6] text-[#2B2D30]">
                {result.suggestion}
              </p>
            </div>

            <div className="mb-4 flex items-center gap-2 text-right">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DCE8F5] text-xs font-bold text-[#3E78B2]">
                ✓
              </span>
              <span className="text-[13px] text-[#7A7670]">
                الإجابات والنتيجة اتحفظوا في بروفايل {childName || 'الطفل'}.
              </span>
            </div>

            <div className="mb-5 rounded-[14px] bg-[#FCF0C8] px-4 py-3.5 text-right text-[13px] leading-[1.6] text-[#5C5028]">
              النتيجة دي مبدئية ومش تشخيص. التشخيص بيفضل للأخصائي.
            </div>

            <button
              type="button"
              onClick={handleFinish}
              className="w-full cursor-pointer rounded-2xl border-none bg-[#3E78B2] p-[15px] text-[17px] font-bold text-white transition hover:bg-[#336699]"
            >
              {result.cta}
            </button>

            <button
              type="button"
              onClick={handleViewReports}
              className="mt-2.5 w-full cursor-pointer rounded-2xl border border-[#D8CFC0] bg-white p-[14px] text-[16px] font-bold text-[#3E78B2] transition hover:bg-[#FCF9F3]"
            >
              عرض تقارير {childName || 'الطفل'}
            </button>

            <button
              type="button"
              onClick={() => setStep(1)}
              className="mt-3 w-full cursor-pointer border-none bg-transparent py-2 text-[15px] font-bold text-[#5C6878] transition hover:text-[#2B2D30]"
            >
              تعديل إجاباتي
            </button>
          </div>
        )}
      </div>
    </div>
  )
}