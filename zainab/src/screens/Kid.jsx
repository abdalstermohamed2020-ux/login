import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { playBubblePop, unlockBubbleAudio } from '../services/bubblePop'
import { playCalmSound } from '../services/calmSounds'
import { addStar, getSession, getStars } from '../utils/session'
import { BackButton } from '../components/ui'

// Child (4-6) screens. Stars start at 0 and grow when tasks are finished.

const KID = '/kid'
const ar = (n) => n.toLocaleString('ar-EG')
const kidName = () => getSession()?.childName?.trim() || getSession()?.name?.trim() || 'يوسف'

function useStars() {
  const [stars, setStars] = useState(getStars)
  useEffect(() => {
    const sync = () => setStars(getStars())
    window.addEventListener('tawasol:stars', sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('tawasol:stars', sync)
      window.removeEventListener('storage', sync)
    }
  }, [])
  return stars
}

const Star = ({ size = 40, fill = '#F4C866', stroke }) => (
  <svg width={size} height={size} viewBox="0 0 24 23" aria-hidden="true">
    <path d="M12 1.5l3 6.3 6.8.8-5 4.7 1.3 6.8L12 16.8l-6.1 3.3 1.3-6.8-5-4.7 6.8-.8z" fill={fill} stroke={stroke} strokeWidth=".9" strokeLinejoin="round" />
  </svg>
)
const Ball = ({ size = 64, fill = '#C9BFF0' }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <circle cx="32" cy="32" r="28" fill={fill} />
    <path d="M8 24c14 8 34 8 48 0M8 40c14-8 34-8 48 0" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
  </svg>
)
const Waves = ({ size = 58 }) => (
  <svg width={size} height={size * 0.7} viewBox="0 0 58 40" fill="none" stroke="#4E82BE" strokeWidth="4" strokeLinecap="round" aria-hidden="true">
    <path d="M4 12c6-6 10-6 16 0s10 6 16 0 10-6 16 0" />
    <path d="M4 26c6-6 10-6 16 0s10 6 16 0 10-6 16 0" stroke="#8DB7E2" />
  </svg>
)
const Face = ({ mood, size = 60 }) => {
  const fill = { happy: '#F4C866', sad: '#8DB7E2', angry: '#EE8E6E', scared: '#CEC6EE' }[mood]
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" aria-hidden="true">
      <circle cx="30" cy="30" r="28" fill={fill} />
      {mood === 'scared' ? (
        <>
          <circle cx="21" cy="24" r="6" fill="#fff" stroke="#1F2D3D" strokeWidth="2.5" />
          <circle cx="39" cy="24" r="6" fill="#fff" stroke="#1F2D3D" strokeWidth="2.5" />
          <circle cx="21" cy="24" r="2" fill="#1F2D3D" />
          <circle cx="39" cy="24" r="2" fill="#1F2D3D" />
          <ellipse cx="30" cy="41" rx="5" ry="6" fill="#1F2D3D" />
        </>
      ) : (
        <g stroke="#1F2D3D" strokeWidth="3.5" strokeLinecap="round" fill="none">
          {mood === 'angry' && <path d="M15 18l10 5M45 18l-10 5" />}
          <circle cx="21" cy="25" r="1.8" fill="#1F2D3D" />
          <circle cx="39" cy="25" r="1.8" fill="#1F2D3D" />
          <path d={mood === 'happy' ? 'M18 36c6 7 18 7 24 0' : 'M19 42c6-6 16-6 22 0'} />
        </g>
      )}
    </svg>
  )
}
const Avatar = () => (
  <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
    <circle cx="28" cy="28" r="27" fill="#fff" />
    <circle cx="28" cy="31" r="18" fill="#F6C7A6" />
    <path d="M10 24c0-10 8-15 18-15s18 5 18 15c-6-3-30-3-36 0z" fill="#24384D" />
    <circle cx="22" cy="31" r="2" fill="#1F2D3D" />
    <circle cx="34" cy="31" r="2" fill="#1F2D3D" />
    <path d="M24 39h8" stroke="#E07B5F" strokeWidth="3" strokeLinecap="round" />
  </svg>
)

function KidPage({ tone = '', children }) {
  const bg =
    tone === 'calm'
      ? 'bg-[#EAF4F2]'
      : tone === 'play'
        ? 'bg-[#FDF8EE]'
        : 'bg-[#F8F5EE]'
  return (
    <div className={`min-h-dvh text-[#1f2d3d] ${bg}`}>
      <main className="mx-auto flex min-h-dvh w-full max-w-[440px] flex-col gap-3.5 px-5 pt-6 pb-8">
        {children}
      </main>
    </div>
  )
}

function KidHeader({ title, back = KID, backState }) {
  const navigate = useNavigate()
  const go = () => navigate(back, backState ? { state: backState } : undefined)
  return (
    <div className="mb-1 flex items-center gap-3">
      <BackButton back={back} onClick={go} />
      <h1 className="m-0 text-xl font-bold text-[#1f2d3d]">{title}</h1>
    </div>
  )
}

const rewardsBack = { from: `${KID}/rewards` }
const reopenTips = { openTips: true }

export function KidHome() {
  const name = kidName()
  const stars = useStars()
  return (
    <KidPage>
      <div className="mb-1 flex items-center gap-3">
        <h1 className="m-0 flex-grow text-2xl font-bold text-[#1f2d3d]">أهلاً يا {name}!</h1>
        <span
          className="inline-flex items-center gap-1.5 rounded-full border border-[#e1e7ef] bg-white px-3.5 py-1.5 text-base font-bold text-[#1f2d3d]"
          aria-label={`عندك ${ar(stars)} نجمة`}
        >
          <Star size={16} stroke="#D9A43A" />
          {ar(stars)}
        </span>
        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[14px] border border-[#e1e7ef] bg-white text-[#1f2d3d] transition hover:border-[#4376ad]"
          aria-label="القائمة"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        </button>
      </div>
      <Link
        to={`${KID}/games`}
        className="flex min-h-[168px] flex-col items-center justify-center gap-2.5 rounded-[26px] bg-[#F4C866] p-5 text-center text-[32px] font-bold text-[#1f2d3d] no-underline transition active:scale-[0.98]"
      >
        <Ball />العب
      </Link>
      <div className="grid grid-cols-2 gap-3.5">
        <Link
          to={`${KID}/calm`}
          className="flex min-h-[144px] flex-col items-center justify-center gap-2.5 rounded-[24px] bg-[#DCEAF7] p-4 text-center text-[22px] font-bold text-[#1f2d3d] no-underline transition active:scale-[0.98]"
        >
          <Waves />اهدأ
        </Link>
        <Link
          to={`${KID}/feelings`}
          className="flex min-h-[144px] flex-col items-center justify-center gap-2.5 rounded-[24px] bg-[#FCDCD0] p-4 text-center text-[22px] font-bold text-[#1f2d3d] no-underline transition active:scale-[0.98]"
        >
          <Face mood="happy" />مشاعري
        </Link>
        <span
          className="flex min-h-[144px] flex-col items-center justify-center gap-2.5 rounded-[24px] bg-[#DFF1E5] p-4 text-center text-[22px] font-bold text-[#1f2d3d]"
          aria-disabled="true"
        >
          <svg width="40" height="52" viewBox="0 0 40 52" aria-hidden="true"><path d="M8 26V10a4 4 0 0 1 8 0v12V6a4 4 0 0 1 8 0v16V10a4 4 0 0 1 8 0v24c0 8-6 14-14 14S8 42 8 34z" fill="#F4C866" /></svg>
          أتكلم
        </span>
        <Link
          to={`${KID}/rewards`}
          className="flex min-h-[144px] flex-col items-center justify-center gap-2.5 rounded-[24px] bg-[#CEC6EE] p-4 text-center text-[22px] font-bold text-[#1f2d3d] no-underline transition active:scale-[0.98]"
        >
          <Star size={60} stroke="#D9A43A" />جوائزي
        </Link>
        <span
          className="flex items-center justify-center gap-2.5 rounded-[20px] border border-[#e1e7ef] bg-white px-4 py-3.5 text-base font-bold text-[#1f2d3d]"
          aria-disabled="true"
        >
          <svg width="22" height="30" viewBox="0 0 22 30" aria-hidden="true"><rect x="7" y="2" width="8" height="20" rx="4" fill="#8DB7E2" /><circle cx="11" cy="24" r="5" fill="#4E82BE" /></svg>
          يومي
        </span>
        <span
          className="flex items-center justify-center gap-2.5 rounded-[20px] border border-[#e1e7ef] bg-white px-4 py-3.5 text-base font-bold text-[#1f2d3d]"
          aria-disabled="true"
        >
          <svg width="32" height="28" viewBox="0 0 32 28" aria-hidden="true"><rect x="2" y="10" width="28" height="16" rx="3" fill="#1F2D3D" /><path d="M2 4l26-3 1.5 7L3.5 11z" fill="#1F2D3D" /></svg>
          فيديوهاتي
        </span>
      </div>
    </KidPage>
  )
}

const FEELINGS = [
  { id: 'happy', label: 'سعيد', bg: 'bg-[#FFF1C9]' },
  { id: 'sad', label: 'حزين', bg: 'bg-[#E1EEF9]' },
  { id: 'angry', label: 'غاضب', bg: 'bg-[#FCE1D6]' },
  { id: 'scared', label: 'خائف', bg: 'bg-[#ECE8F8]' },
]
const HARD_FEELINGS = new Set(['sad', 'angry', 'scared'])

export function KidFeelings() {
  const [picked, setPicked] = useState(null)
  const [askCalm, setAskCalm] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const backTo = location.state?.from || KID
  const pick = (id) => {
    setPicked(id)
    setAskCalm(HARD_FEELINGS.has(id))
  }
  return (
    <KidPage>
      <KidHeader title="كيف تشعر؟" back={backTo} backState={backTo === `${KID}/rewards` ? reopenTips : undefined} />
      <div className="grid flex-grow grid-cols-2 gap-3.5">
        {FEELINGS.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={picked === f.id}
            onClick={() => pick(f.id)}
            className={`flex min-h-[220px] cursor-pointer flex-col items-center justify-center gap-3 rounded-[24px] border-2 p-5 text-[24px] font-bold text-[#1f2d3d] transition active:scale-[0.98] ${f.bg} ${
              picked === f.id ? 'border-[#1f2d3d] ring-2 ring-[#1f2d3d]/20' : 'border-transparent'
            }`}
          >
            <Face mood={f.id} size={84} />{f.label}
          </button>
        ))}
      </div>
      {askCalm ? (
        <div className="flex flex-col gap-3 rounded-[22px] border border-[#e1e7ef] bg-white p-4 text-center" role="group" aria-label="اقتراح ركن الهدوء">
          <p className="m-0 text-lg font-bold text-[#1f2d3d]">إيه رأيك نروح ركن الهدوء؟</p>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => navigate(`${KID}/calm`, { state: location.state })}
              className="h-[56px] w-full cursor-pointer rounded-2xl bg-[#4376ad] px-4 text-[20px] font-bold text-white transition hover:bg-[#2f5a8a]"
            >
              موافق
            </button>
            <button
              type="button"
              onClick={() => setAskCalm(false)}
              className="h-[56px] w-full cursor-pointer rounded-2xl border-2 border-[#4376ad] bg-transparent px-4 text-[20px] font-bold text-[#2f5a8a] transition hover:bg-[#dce8f5]/50"
            >
              لا
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          className="h-[60px] w-full cursor-pointer rounded-2xl bg-[#4376ad] px-4 text-[22px] font-bold text-white transition hover:bg-[#2f5a8a] disabled:cursor-not-allowed disabled:opacity-45"
          disabled={!picked}
          onClick={() => {
            if (picked) addStar()
            navigate(backTo, backTo === `${KID}/rewards` ? { state: reopenTips } : undefined)
          }}
        >
          تم
        </button>
      )}
    </KidPage>
  )
}

const SOUNDS = [
  { id: 'waves', label: 'صوت الموج', icon: <Waves size={48} /> },
  { id: 'rain', label: 'صوت المطر', icon: <svg width="48" height="32" viewBox="0 0 48 32" aria-hidden="true"><path d="M14 30a10 10 0 0 1-1-20 12 12 0 0 1 23 3 8 8 0 0 1-1 17z" fill="#CFE3F6" stroke="#8DB7E2" strokeWidth="2" /></svg> },
]

const BREATH_CYCLE_MS = 8000

function BreathBuddy({ phase }) {
  return (
    <div className="flex flex-col items-center" role="img" aria-label={phase === 'in' ? 'الطفل بيشهق' : 'الطفل بيزفّر'}>
      <svg viewBox="0 0 200 210" width="190" height="200" aria-hidden="true">
        <ellipse cx="100" cy="200" rx="40" ry="6" fill="#c5ddd6" />

        {/* Cute short legs */}
        <path d="M78 155c0 14 4 24 12 26" fill="none" stroke="#F8D2B8" strokeWidth="12" strokeLinecap="round" />
        <path d="M122 155c0 14-4 24-12 26" fill="none" stroke="#F8D2B8" strokeWidth="12" strokeLinecap="round" />
        <ellipse cx="88" cy="182" rx="11" ry="6" fill="#FF9F7A" />
        <ellipse cx="112" cy="182" rx="11" ry="6" fill="#FF9F7A" />

        {/* Round body + belly that grows on inhale */}
        <g className={`origin-[100px_132px] transition-transform duration-[4000ms] ease-in-out ${phase === 'in' ? 'scale-110' : 'scale-95'}`}>
          <ellipse cx="100" cy="132" rx="42" ry="38" fill="#7EC8F0" />
          <ellipse cx="100" cy="138" rx="30" ry="26" fill="#A8DCF7" />
          <ellipse cx="90" cy="128" rx="10" ry="8" fill="#fff" opacity=".45" />
          {/* Little heart on tummy */}
          <path d="M100 136c-1.5-3-5-3-5 0 0 3 5 7 5 7s5-4 5-7c0-3-3.5-3-5 0z" fill="#FF8FA3" opacity=".85" />
          <g>
            <circle cx="62" cy="140" r="10" fill="#F8D2B8" />
            <circle cx="138" cy="140" r="10" fill="#F8D2B8" />
          </g>
        </g>

        {/* Big cute head */}
        <g className={`origin-[100px_62px] transition-transform duration-[4000ms] ease-in-out ${phase === 'in' ? '-translate-y-1.5' : 'translate-y-0'}`}>
          <circle cx="100" cy="62" r="42" fill="#F8D2B8" />
          {/* Soft fluffy hair */}
          <path d="M62 66c2-32 18-46 38-46s36 14 38 46c-10-16-24-22-38-22S72 50 62 66z" fill="#5B4B7A" />
          <circle cx="72" cy="40" r="10" fill="#5B4B7A" />
          <circle cx="100" cy="30" r="12" fill="#5B4B7A" />
          <circle cx="128" cy="40" r="10" fill="#5B4B7A" />
          <circle cx="58" cy="72" r="8" fill="#F0B897" />
          <circle cx="142" cy="72" r="8" fill="#F0B897" />
          {/* Sparkly eyes */}
          <g>
            <ellipse cx="84" cy="64" rx="7" ry="8" fill="#2C2340" />
            <ellipse cx="116" cy="64" rx="7" ry="8" fill="#2C2340" />
            <circle cx="81" cy="61" r="2.4" fill="#fff" />
            <circle cx="113" cy="61" r="2.4" fill="#fff" />
            <circle cx="86" cy="67" r="1.2" fill="#fff" opacity=".7" />
            <circle cx="118" cy="67" r="1.2" fill="#fff" opacity=".7" />
          </g>
          {/* Blush */}
          <ellipse cx="72" cy="80" rx="8" ry="5" fill="#FF9AA8" opacity=".85" />
          <ellipse cx="128" cy="80" rx="8" ry="5" fill="#FF9AA8" opacity=".85" />
          <ellipse cx="100" cy="78" rx="4" ry="3" fill="#E9A888" />
          <ellipse cx="100" cy="94" rx="9" ry="7" fill="#E56B6B" />
          <ellipse cx="100" cy="97" rx="4.5" ry="2.8" fill="#FF9AA8" />
        </g>

        {/* Inhale: air into nose */}
        <g className={`transition-opacity duration-1000 ${phase === 'in' ? 'opacity-90' : 'opacity-0'}`} aria-hidden="true">
          <circle cx="100" cy="78" r="6" fill="#9FD6E8" />
          <circle cx="100" cy="78" r="8" fill="#C8EBF4" />
          <circle cx="100" cy="78" r="5" fill="#7EC8E3" />
        </g>
        {/* Exhale: air out of mouth */}
        <g className={`transition-opacity duration-1000 ${phase === 'out' ? 'opacity-90' : 'opacity-0'}`} aria-hidden="true">
          <circle cx="100" cy="94" r="7" fill="#9FD6E8" />
          <circle cx="100" cy="94" r="9" fill="#C8EBF4" />
          <circle cx="100" cy="94" r="6" fill="#8BC9B8" />
        </g>
      </svg>
      <span className="mt-1 inline-block rounded-full bg-white/90 px-3.5 py-1 text-sm font-bold text-[#2f5a8a]">
        {phase === 'in' ? 'شهيق ↑ بطن كبير' : 'زفير ↓ بطن صغير'}
      </span>
    </div>
  )
}

export function KidCalmPick() {
  const navigate = useNavigate()
  const location = useLocation()
  const backTo = location.state?.from || KID
  const go = (path) => navigate(path, { state: { from: backTo, via: `${KID}/calm` } })
  return (
    <KidPage tone="calm">
      <KidHeader title="اهدأ" back={backTo} backState={backTo === `${KID}/rewards` ? reopenTips : undefined} />
      <h1 className="mt-3 mb-0 text-center text-[28px] font-bold text-[#1f2d3d]">اختار إيه تحب تعمل</h1>
      <p className="m-0 mb-2 text-center text-sm text-[#5b6878]">ركن الهدوء أو فرقّع الفقاقيع</p>
      <div className="flex-1" />
      <button
        type="button"
        onClick={() => go(`${KID}/breathe`)}
        className="flex min-h-[180px] w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-[26px] border-0 bg-[#DCEAF7] p-5 text-[28px] font-bold text-[#1f2d3d] transition active:scale-[0.98]"
      >
        <Waves size={64} />
        ركن الهدوء
      </button>
      <button
        type="button"
        onClick={() => go(`${KID}/bubbles`)}
        className="flex min-h-[180px] w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-[26px] border-0 bg-[#FFF4E0] p-5 text-[28px] font-bold text-[#1f2d3d] transition active:scale-[0.98]"
      >
        <Ball size={64} fill="#F4C866" />
        فرقّع الفقاقيع
      </button>
      <div className="flex-1" />
    </KidPage>
  )
}

const CALM_STAR_SECONDS = 60

export function KidCalm() {
  const navigate = useNavigate()
  const location = useLocation()
  // Prefer the calm picker; keep rewards (or other) as the page after that.
  const backTo = location.state?.via || `${KID}/calm`
  const [playing, setPlaying] = useState(null)
  const [phase, setPhase] = useState('in')
  const [left, setLeft] = useState(CALM_STAR_SECONDS)
  const [earned, setEarned] = useState(false)
  const [askBubbles, setAskBubbles] = useState(false)
  useEffect(() => {
    if (!playing) return undefined
    return playCalmSound(playing)
  }, [playing])
  useEffect(() => {
    const started = performance.now()
    let frame = 0
    const tick = (now) => {
      const t = ((now - started) % BREATH_CYCLE_MS) / BREATH_CYCLE_MS
      setPhase(t < 0.5 ? 'in' : 'out')
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])
  useEffect(() => {
    if (earned) return undefined
    const started = Date.now()
    const id = setInterval(() => {
      const passed = Math.floor((Date.now() - started) / 1000)
      const remain = Math.max(CALM_STAR_SECONDS - passed, 0)
      setLeft(remain)
      if (remain === 0) {
        addStar()
        setEarned(true)
        setAskBubbles(true)
        setPlaying(null)
        clearInterval(id)
      }
    }, 250)
    return () => clearInterval(id)
  }, [earned])
  const label = phase === 'in' ? 'شهيق' : 'زفير'
  return (
    <KidPage tone="calm">
      <KidHeader title="ركن الهدوء" back={backTo} backState={{ from: location.state?.from }} />
      <div className="grid flex-grow place-items-center content-center gap-2.5">
        <BreathBuddy phase={phase} />
        <div
          className={`flex h-28 w-28 items-center justify-center rounded-full bg-[#DCEAF7]/80 transition-transform duration-[4000ms] ease-in-out ${
            phase === 'in' ? 'scale-115' : 'scale-95'
          }`}
        >
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#4376ad] text-xl font-bold text-white" aria-live="polite">
            {label}
          </div>
        </div>
        <p className="m-0 text-center text-[18px] text-[#2f5a8a]">
          {phase === 'in' ? 'خد نفس كبير من أنفك… بطنك بتكبر' : 'طلّع النفس من بقك… بطنك بتصغّر'}
        </p>
        <p className="m-0 rounded-full bg-white/85 px-4 py-1.5 text-center text-sm font-bold text-[#2f5a8a]" role="status" aria-live="polite">
          {earned ? 'برافو! خدّت نجمة ⭐' : `اقعد دقيقة هنا… باقي ${ar(left)} ثانية لنجمة`}
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3.5">
        {SOUNDS.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={playing === s.id}
            aria-label={playing === s.id ? `إيقاف ${s.label}` : `تشغيل ${s.label}`}
            onClick={() => setPlaying(playing === s.id ? null : s.id)}
            className={`flex min-h-[128px] cursor-pointer flex-col items-center justify-center gap-2.5 rounded-[24px] border-2 bg-white p-4 text-[18px] font-bold text-[#1f2d3d] transition ${
              playing === s.id ? 'border-[#4376ad] bg-[#dce8f5]/40' : 'border-[#e1e7ef]'
            }`}
          >
            {s.icon}{s.label}
          </button>
        ))}
      </div>
      {askBubbles && (
        <div className="flex flex-col gap-3 rounded-[22px] border border-[#e1e7ef] bg-white p-4 text-center" role="group" aria-label="اقتراح فرقعة الفقاقيع">
          <p className="m-0 text-lg font-bold text-[#1f2d3d]">إيه رأيك نفرقّع الفقاقيع؟</p>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => navigate(`${KID}/bubbles`, { state: location.state })}
              className="h-[56px] w-full cursor-pointer rounded-2xl bg-[#4376ad] px-4 text-[20px] font-bold text-white transition hover:bg-[#2f5a8a]"
            >
              موافق
            </button>
            <button
              type="button"
              onClick={() => setAskBubbles(false)}
              className="h-[56px] w-full cursor-pointer rounded-2xl border-2 border-[#4376ad] bg-transparent px-4 text-[20px] font-bold text-[#2f5a8a] transition hover:bg-[#dce8f5]/50"
            >
              لا
            </button>
          </div>
        </div>
      )}
      <button
        type="button"
        disabled={!playing}
        onClick={() => setPlaying(null)}
        className={`w-full cursor-pointer rounded-2xl border-2 bg-transparent px-4 py-3 text-base font-bold text-[#1f2d3d] transition disabled:cursor-not-allowed disabled:opacity-50 ${
          playing ? 'border-[#4376ad]' : 'border-[#c5d0dc]'
        }`}
      >
        إيقاف الصوت
      </button>
    </KidPage>
  )
}

const STAR_WAYS = [
  { to: `${KID}/calm`, label: 'اهدأ' },
  { to: `${KID}/games/what-to-do`, label: 'أعمل إيه؟' },
]

export function KidRewards() {
  const stars = useStars()
  const location = useLocation()
  const [openTips, setOpenTips] = useState(() => !!location.state?.openTips)
  useEffect(() => {
    if (location.state?.openTips) setOpenTips(true)
  }, [location.state])
  const rem = stars % 4
  const filled = stars === 0 ? 0 : rem === 0 ? 4 : rem
  return (
    <KidPage>
      <KidHeader title="جوائزي" />
      <div role="img" aria-label={`${ar(filled)} نجوم من ٤`} className="mt-1.5 flex justify-center gap-2.5">
        {[1, 2, 3, 4].map((i) => (
          <Star key={i} size={56} fill={i <= filled ? '#F4C866' : '#EFE3CC'} stroke={i <= filled ? '#D9A43A' : '#D9C7A3'} />
        ))}
      </div>
      <div className="text-center text-[30px] font-bold text-[#1f2d3d]">{ar(stars)} نجمة!</div>
      <div className="grid grid-cols-2 gap-3.5">
        <div className="flex min-h-[148px] flex-col items-center justify-center gap-2.5 rounded-[24px] bg-[#F4C866] p-4 text-center text-[20px] font-bold text-[#1f2d3d]">
          <Star size={52} fill="none" stroke="#D9A43A" />
          كل مهمة = نجمة
        </div>
        <div className="flex min-h-[148px] flex-col justify-center rounded-[24px] bg-[#ECE8F8] p-4 text-center">
          <button
            type="button"
            aria-expanded={openTips}
            onClick={() => setOpenTips((v) => !v)}
            className="flex w-full cursor-pointer flex-col items-center justify-center gap-1.5 border-0 bg-transparent p-0 text-[18px] font-bold text-[#1f2d3d]"
          >
            <Ball size={44} fill="#8C7BD6" />
            <span>كمّل عشان تكسب</span>
            <span className={`text-xs text-[#5b6878] transition-transform ${openTips ? 'rotate-180' : ''}`} aria-hidden="true">▼</span>
          </button>
          {openTips && (
            <div className="mt-2.5 flex flex-col gap-2 border-t border-[#1f2d3d]/10 pt-2.5" role="group" aria-label="اقتراحات عشان تاخد نجمة">
              <p className="m-0 text-xs font-medium text-[#5b6878]">اقتراحات تاخد بيها نجمة</p>
              {STAR_WAYS.map((w) => (
                <Link
                  key={w.to}
                  to={w.to}
                  state={rewardsBack}
                  className="block rounded-xl bg-white px-3 py-2 text-sm font-bold text-[#2f5a8a] no-underline hover:bg-[#dce8f5]"
                >
                  {w.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </KidPage>
  )
}

const GoArrow = ({ bg }) => (
  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${bg}`} aria-hidden="true">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
  </span>
)

export function KidGames() {
  const navigate = useNavigate()
  return (
    <KidPage tone="play">
      <BackButton back={KID} withText onClick={() => navigate(KID)} />
      <h1 className="mt-4 mb-0 text-center text-[26px] font-bold text-[#1f2d3d]">اختار لعبة جديدة</h1>
      <p className="m-0 mb-2 text-center text-sm text-[#5b6878]">يلا نلعب! اختار لعبة</p>
      <Link
        to={`${KID}/games/what-to-do`}
        className="flex items-center gap-3.5 rounded-[22px] bg-[#CEC6EE] p-4 text-right text-[#1f2d3d] no-underline transition active:scale-[0.99]"
      >
        <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-white" aria-hidden="true"><Face mood="happy" size={34} /></span>
        <span className="flex flex-grow flex-col gap-0.5"><b className="text-base font-bold text-[#1f2d3d]">أعمل إيه؟</b><small className="text-[13px] text-[#5b6878]">تمثيل وتخمين بالحركة</small></span>
        <GoArrow bg="bg-[#4376ad]" />
      </Link>
      {/* TODO-DESIGN: these two games are in the next row of the Figma; they open nothing yet. */}
      <div className="flex items-center gap-3.5 rounded-[22px] bg-[#FCE8C3] p-4 text-right text-[#1f2d3d]" aria-disabled="true">
        <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-white" aria-hidden="true">
          <svg width="34" height="34" viewBox="0 0 34 34"><circle cx="9" cy="9" r="6" fill="#4376AD" /><rect x="19" y="3" width="12" height="12" rx="3" fill="#F4C866" /><path d="M9 19l6 11H3z" fill="#EE8E6E" /><circle cx="25" cy="25" r="6" fill="none" stroke="#1F2D3D" strokeWidth="2" strokeDasharray="3 3" /></svg>
        </span>
        <span className="flex flex-grow flex-col gap-0.5"><b className="text-base font-bold text-[#1f2d3d]">إيه اللي ناقص؟</b><small className="text-[13px] text-[#5b6878]">دوّر على الشكل اللي مش موجود</small></span>
        <GoArrow bg="bg-[#E0A93B]" />
      </div>
      <div className="flex items-center gap-3.5 rounded-[22px] bg-[#DFF1E5] p-4 text-right text-[#1f2d3d]" aria-disabled="true">
        <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-[#EEF2F7] text-lg font-bold text-[#4376ad]" aria-hidden="true">أ</span>
        <span className="flex flex-grow flex-col gap-0.5"><b className="text-base font-bold text-[#1f2d3d]">كتابة وفهم</b><small className="text-[13px] text-[#5b6878]">رتّب الصور واسمع الحكاية</small></span>
        <GoArrow bg="bg-[#4376ad]" />
      </div>
    </KidPage>
  )
}

const SCENARIOS = [
  {
    id: 'sad',
    prompt: 'صاحبك زعلان',
    ok: 'برافو! الطبطبة بتفرّح صاحبك',
    options: [
      { id: 'hug', label: 'أطبطب عليه', bg: 'bg-[#F4C866]', right: true },
      { id: 'leave', label: 'أسيبه وامشي', bg: 'bg-[#C5DBF0]' },
      { id: 'laugh', label: 'أضحك عليه', bg: 'bg-[#F29A78]' },
    ],
  },
  {
    id: 'share',
    prompt: 'صاحبك عايز يلعب بلعبتك',
    ok: 'برافو! المشاركة بتفرّح الكل',
    options: [
      { id: 'share', label: 'أشاركه وألعب معاه', bg: 'bg-[#F4C866]', right: true },
      { id: 'hide', label: 'أخبي اللعبة', bg: 'bg-[#C5DBF0]' },
      { id: 'shout', label: 'أزعق وأقول لا', bg: 'bg-[#F29A78]' },
    ],
  },
  {
    id: 'help',
    prompt: 'صاحبك وقع الكتب منه',
    ok: 'برافو! المساعدة حاجة حلوة',
    options: [
      { id: 'help', label: 'أساعده يجمعهم', bg: 'bg-[#F4C866]', right: true },
      { id: 'watch', label: 'أتفرج ومش أعمل حاجة', bg: 'bg-[#C5DBF0]' },
      { id: 'kick', label: 'أرفس الكتب', bg: 'bg-[#F29A78]' },
    ],
  },
  {
    id: 'turn',
    prompt: 'دور صاحبك على الأرجوحة',
    ok: 'برافو! نستنى دورنا بهدوء',
    options: [
      { id: 'wait', label: 'أستنى دوري بصبر', bg: 'bg-[#F4C866]', right: true },
      { id: 'push', label: 'أدفعه وأنزل', bg: 'bg-[#F29A78]' },
      { id: 'cry', label: 'أعيّط عشان ألعب دلوقتي', bg: 'bg-[#C5DBF0]' },
    ],
  },
]

export function KidWhatToDo() {
  const navigate = useNavigate()
  const location = useLocation()
  const backTo = location.state?.from || `${KID}/games`
  const [step, setStep] = useState(0)
  const [picked, setPicked] = useState(null)
  const [starred, setStarred] = useState(() => new Set())
  const [askNext, setAskNext] = useState(false)
  const scenario = SCENARIOS[step]
  const choice = scenario.options.find((o) => o.id === picked)
  const last = step >= SCENARIOS.length - 1
  const choose = (id) => {
    setPicked(id)
    const option = scenario.options.find((o) => o.id === id)
    if (!option?.right) {
      setAskNext(false)
      return
    }
    if (!starred.has(scenario.id)) {
      addStar()
      setStarred(new Set(starred).add(scenario.id))
    }
    setAskNext(true)
  }
  const goNext = () => {
    if (last) {
      navigate(backTo, backTo === `${KID}/rewards` ? { state: reopenTips } : undefined)
      return
    }
    setStep(step + 1)
    setPicked(null)
    setAskNext(false)
  }
  return (
    <KidPage tone="play">
      <div className="flex items-center justify-between">
        <BackButton
          back={backTo}
          withText
          onClick={() => navigate(backTo, backTo === `${KID}/rewards` ? { state: reopenTips } : undefined)}
        />
      </div>
      <div className="flex flex-grow flex-col justify-center gap-3.5">
        <h1 className="m-0 text-center text-[30px] font-bold text-[#1f2d3d]">أعمل إيه؟</h1>
        <p className="m-0 text-center text-sm text-[#5b6878]">سؤال {ar(step + 1)} من {ar(SCENARIOS.length)}</p>
        <p className="m-0 mb-4 text-center text-[21px] font-bold text-[#1f2d3d]">{scenario.prompt}</p>
        {scenario.options.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={picked === o.id}
            onClick={() => choose(o.id)}
            className={`w-full cursor-pointer rounded-[20px] border-2 px-5 py-4 text-center text-[20px] font-bold text-[#1f2d3d] transition active:scale-[0.99] ${o.bg} ${
              picked === o.id ? 'border-[#1f2d3d] ring-2 ring-[#1f2d3d]/20' : 'border-transparent'
            }`}
          >
            {o.label}
          </button>
        ))}
        {choice && (
          <p
            role="status"
            className={`mt-2 mb-0 rounded-2xl p-3.5 text-center text-[17px] font-bold ${
              choice.right ? 'bg-[#E7F4EA] text-[#23683A]' : 'bg-white text-[#8A3B1E]'
            }`}
          >
            {choice.right
              ? `${scenario.ok}${starred.has(scenario.id) ? ' ⭐' : ''}`
              : 'فكّر تاني... اختار حاجة ألطف'}
          </p>
        )}
        {askNext && (
          <div className="flex flex-col gap-3 rounded-[22px] border border-[#e1e7ef] bg-white p-4 text-center" role="group" aria-label={last ? 'خلصت الأسئلة' : 'السؤال الجاي'}>
            <p className="m-0 text-lg font-bold text-[#1f2d3d]">{last ? 'خلّصت الأسئلة! نرجع للرئيسية؟' : 'إيه رأيك نجاوب سؤال كمان؟'}</p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={goNext}
                className="h-[56px] w-full cursor-pointer rounded-2xl bg-[#4376ad] px-4 text-[20px] font-bold text-white transition hover:bg-[#2f5a8a]"
              >
                موافق
              </button>
              <button
                type="button"
                onClick={() => (last ? navigate(backTo, backTo === `${KID}/rewards` ? { state: reopenTips } : undefined) : setAskNext(false))}
                className="h-[56px] w-full cursor-pointer rounded-2xl border-2 border-[#4376ad] bg-transparent px-4 text-[20px] font-bold text-[#2f5a8a] transition hover:bg-[#dce8f5]/50"
              >
                لا
              </button>
            </div>
          </div>
        )}
      </div>
    </KidPage>
  )
}

// x is a % of the field width so the layout holds on narrow phones.
const BUBBLES = [
  { id: 1, color: 'blue', x: 2.4, y: 60, size: 92 },
  { id: 2, color: 'yellow', x: 35.2, y: 48, size: 72 },
  { id: 3, color: 'orange', x: 61.2, y: 58, size: 112 },
  { id: 4, color: 'yellow', x: 7.8, y: 178, size: 72 },
  { id: 5, color: 'light', x: 37.6, y: 168, size: 82 },
  { id: 6, color: 'blue', x: 67.5, y: 180, size: 82 },
]

const BUBBLE_COLORS = {
  blue: 'bg-gradient-to-br from-[#9BC3EA] to-[#4E82BE]',
  yellow: 'bg-gradient-to-br from-[#FCE39D] to-[#F4C866]',
  orange: 'bg-gradient-to-br from-[#F8B79E] to-[#EE8E6E]',
  light: 'bg-gradient-to-br from-[#E2EFFB] to-[#A9CDF0]',
}

export function KidBubbles() {
  const [popped, setPopped] = useState([])
  const [popping, setPopping] = useState(null)
  const [earned, setEarned] = useState(false)
  const [soundOn, setSoundOn] = useState(true)
  const totalStars = useStars()
  const n = popped.length
  const progressStars = Math.floor(n / 2)
  const done = n === BUBBLES.length
  useEffect(() => {
    if (!done || earned) return
    addStar()
    setEarned(true)
  }, [done, earned])
  const playAgain = () => {
    setPopped([])
    setPopping(null)
    setEarned(false)
  }
  const pop = (id) => {
    if (soundOn) {
      unlockBubbleAudio().then(() => playBubblePop())
    }
    setPopping(id)
  }
  const toggleSound = () => {
    setSoundOn((on) => {
      const next = !on
      if (next) unlockBubbleAudio().then(() => playBubblePop())
      return next
    })
  }
  const navigate = useNavigate()
  const location = useLocation()
  const backTo = location.state?.via || `${KID}/calm`
  return (
    <KidPage tone="play">
      <div className="flex items-center justify-between gap-2">
        <BackButton
          back={backTo}
          withText
          onClick={() => navigate(backTo, { state: { from: location.state?.from } })}
        />
        <button
          type="button"
          aria-pressed={!soundOn}
          aria-label={soundOn ? 'إيقاف صوت الفرقعة' : 'تشغيل صوت الفرقعة'}
          onClick={toggleSound}
          className={`cursor-pointer rounded-full border border-[#e1e7ef] bg-white px-3.5 py-2 text-sm font-bold text-[#1f2d3d] transition ${
            soundOn ? '' : 'opacity-60'
          }`}
        >
          {soundOn ? '🔊 صوت' : '🔇 واقف'}
        </button>
      </div>
      <h1 className="m-0 text-center text-[26px] font-bold text-[#1f2d3d]">فرقّع الفقاقيع</h1>
      <p className="m-0 text-center text-[17px] text-[#5b6878]">فرّغ زعلك</p>
      <div className="flex items-center justify-center gap-2">
        <Avatar />
        <span className="rounded-[22px] bg-white px-[18px] py-2.5 text-[20px] font-bold text-[#1f2d3d]">
          {done ? (earned ? 'برافو! خدّت نجمة ⭐' : 'برافو! خلّصتهم كلهم') : 'شاطر! كمّل فرقعة'}
        </span>
      </div>
      <div className="relative h-[310px] w-full overflow-hidden rounded-[28px] border border-[#e1e7ef] bg-white/75">
        {BUBBLES.filter((b) => !popped.includes(b.id)).map((b) => (
          <button
            key={b.id}
            type="button"
            aria-label="فرقّع الفقاعة"
            className={`absolute flex cursor-pointer items-center justify-center rounded-full border-4 border-white/80 shadow-md transition-transform active:scale-90 ${
              BUBBLE_COLORS[b.color]
            } ${popping === b.id ? 'animate-[ping_0.35s_ease-out_forwards]' : ''}`}
            style={{ left: `${b.x}%`, top: b.y, width: b.size, height: b.size }}
            disabled={popping !== null}
            onClick={() => pop(b.id)}
            onAnimationEnd={() => { setPopped([...popped, b.id]); setPopping(null) }}
          >
            {popping === b.id && <Star size={b.size * 0.6} stroke="#D9A43A" />}
          </button>
        ))}
        {done && (
          <button
            type="button"
            onClick={playAgain}
            className="absolute inset-x-[20%] bottom-[40%] cursor-pointer rounded-2xl bg-[#4376ad] px-4 py-3.5 text-base font-bold text-white transition hover:bg-[#2f5a8a]"
          >
            العب تاني
          </button>
        )}
      </div>
      <div className="mx-auto rounded-full border border-[#e1e7ef] bg-white px-4 py-2 text-center text-sm font-bold text-[#1f2d3d]" aria-live="polite">
        فرقعت {ar(n)} من {ar(BUBBLES.length)} · نجومك {ar(totalStars)}
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-[#e1e7ef]" role="progressbar" aria-valuemin={0} aria-valuemax={BUBBLES.length} aria-valuenow={n}>
        <span className="block h-full rounded-full bg-[#F4C866] transition-all duration-300" style={{ width: `${(n / BUBBLES.length) * 100}%` }} />
      </div>
      <div role="img" aria-label={`${ar(progressStars)} نجوم من ${ar(3)}`} className="flex justify-center gap-2.5">
        {[0, 1, 2].map((i) => <Star key={i} fill={i < progressStars ? '#F4C866' : '#E3EAF3'} />)}
      </div>
    </KidPage>
  )
}