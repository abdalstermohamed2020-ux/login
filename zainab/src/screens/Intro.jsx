import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Logo, LogoTile, Photo, Shell, TAGLINE } from '../components/ui'

export function Splash() {
  const navigate = useNavigate()
  useEffect(() => {
    const t = setTimeout(() => navigate('/onboarding', { replace: true }), 2000)
    return () => clearTimeout(t)
  }, [navigate])
  return (
    <button
      type="button"
      onClick={() => navigate('/onboarding', { replace: true })}
      className="flex min-h-dvh w-full cursor-pointer flex-col items-center justify-center gap-3 border-0 bg-[#4376ad] p-6 text-center text-white"
    >
      <Logo size={110} ring="#4376ad" />
      <h1 className="m-0 text-[34px] font-bold text-white">تواصُل</h1>
      <p className="m-0 max-w-[300px] text-base text-white/85">{TAGLINE}</p>
    </button>
  )
}

const SLIDES = [
  { img: '/images/onboarding-1.jpg', alt: 'ولي أمر يلعب مع طفله', title: 'العب وتعلّم', text: 'أنشطة تفاعلية بتساعد طفلك يتواصل ويعبّر عن مشاعره ويتعلّم مهارات جديدة.' },
  { img: '/images/onboarding-2.jpg', alt: 'أم تبتسم لطفلها', title: 'مناسب لسن طفلك', text: 'أنشطة مناسبة لسن طفلك، عشان يلعب ويتعلّم براحته.' },
  { img: '/images/onboarding-3.jpg', alt: 'أخصائية تتابع طفلاً', title: 'إنتي بتختاري الأخصائي', text: 'ولي الأمر يختار أخصائي الكلام أو التوحد للطفل، ويتابع كل خطوة بصلاحياته.' },
]

// Steps live in state, so the URL stays /onboarding for all three slides.
export function Onboarding() {
  const [step, setStep] = useState(1)
  const navigate = useNavigate()
  const slide = SLIDES[step - 1]
  const next = () => (step < SLIDES.length ? setStep(step + 1) : navigate('/welcome'))
  return (
    <Shell>
      <Link to="/welcome" className="self-start px-1 py-2.5 text-sm font-medium text-[#5b6878] no-underline hover:text-[#1f2d3d]">
        تخطّي
      </Link>
      <div className="flex-1" />
      <Photo src={slide.img} alt={slide.alt} className="h-[240px] w-full rounded-[24px]" />
      <h1 className="mt-5 mb-0 text-center text-[26px] font-bold text-[#1f2d3d]">{slide.title}</h1>
      <p className="m-0 text-center text-base leading-[1.9] text-[#5b6878]">{slide.text}</p>
      <div className="flex-1" />
      <div className="my-2 flex items-center justify-center gap-2" aria-label={`الخطوة ${step} من ${SLIDES.length}`}>
        {SLIDES.map((_, i) => (
          <span
            key={i}
            className={
              i === step - 1
                ? 'h-2.5 w-6 rounded-full bg-[#4376ad] transition-all'
                : 'h-2.5 w-2.5 rounded-full bg-[#dce8f5] transition-all'
            }
          />
        ))}
      </div>
      <button
        type="button"
        onClick={next}
        className="w-full cursor-pointer rounded-2xl bg-[#4376ad] px-4 py-3.5 text-base font-bold text-white transition hover:bg-[#2f5a8a]"
      >
        التالي
      </button>
    </Shell>
  )
}

const TOPICS = [
  { img: '/images/welcome-activities.jpg', label: 'أنشطة' },
  { img: '/images/welcome-calm.jpg', label: 'هدوء' },
  { img: '/images/welcome-feelings.jpg', label: 'مشاعر' },
  { img: '/images/welcome-communication.jpg', label: 'تواصل' },
]

export function Welcome() {
  return (
    <Shell>
      <div className="text-xl font-bold text-[#1f2d3d]">تواصُل</div>
      <div className="self-center"><LogoTile /></div>
      <h1 className="m-0 text-center text-[26px] font-bold leading-[1.5] text-[#1f2d3d]">معاً لتواصل أفضل مع طفلك</h1>
      <p className="m-0 text-center text-sm leading-relaxed text-[#5b6878]">
        للأطفال اللي عندهم صعوبة في الكلام أو توحد. ولي الأمر هو اللي يختار الأخصائي.
      </p>
      <div className="mt-2 grid grid-cols-2 gap-3">
        {TOPICS.map((t) => (
          <div key={t.label} className="overflow-hidden rounded-[18px] border border-[#e1e7ef] bg-white text-center">
            <Photo src={t.img} alt={t.label} className="h-[92px] w-full" />
            <div className="py-2.5 text-sm font-bold text-[#1f2d3d]">{t.label}</div>
          </div>
        ))}
      </div>
      <div className="flex-1" />
      <Link
        to="/account-type"
        className="block w-full rounded-2xl bg-[#4376ad] px-4 py-3.5 text-center text-base font-bold text-white no-underline transition hover:bg-[#2f5a8a]"
      >
        إنشاء حساب
      </Link>
      <Link
        to="/login"
        className="block w-full rounded-2xl border-2 border-[#4376ad] bg-transparent px-4 py-3 text-center text-base font-bold text-[#2f5a8a] no-underline transition hover:bg-[#dce8f5]/50"
      >
        تسجيل الدخول
      </Link>
    </Shell>
  )
}