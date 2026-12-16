import { useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { FOCUS, specialistById, specialistsFor } from '../data/specialists'
import { getSession, saveFocus, saveSpecialist } from '../utils/session'
import { Logo } from '../components/ui'

const ar = (n) => n.toLocaleString('ar-EG')

function useFamily() {
  const session = getSession()
  const child = session?.childName?.trim() || ''
  const age = session?.childAge
  const focus = FOCUS[session?.focus] ? session.focus : 'both'
  return {
    session,
    child,
    childLabel: child || 'طفلك',
    age,
    focus,
    chosenId: session?.specialistId || '',
    chosenName: session?.specialistName || '',
    kidReady: age >= 4 && age <= 6,
  }
}

function Brand() {
  return (
    <Link to="/parent" className="inline-flex items-center gap-2.5 text-xl font-bold text-[#2f5a8a] no-underline">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#4376ad]">
        <Logo size={30} />
      </span>
      تواصُل
    </Link>
  )
}

function Topbar({ childLabel, kidReady }) {
  return (
    <header className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#e1e7ef] pb-4">
      <Brand />
      <nav className="flex flex-wrap items-center gap-5 text-[15px] font-bold">
        <Link to="/parent/specialists" className="text-[#5b6878] no-underline transition hover:text-[#2f5a8a]">
          الأخصائيين
        </Link>
        {kidReady && (
          <Link to="/kid" className="text-[#5b6878] no-underline transition hover:text-[#2f5a8a]">
            مساحة {childLabel}
          </Link>
        )}
        <Link to="/welcome" className="text-[#5b6878] no-underline transition hover:text-[#2f5a8a]">
          الحساب
        </Link>
      </nav>
    </header>
  )
}

function Tags({ focus }) {
  return (
    <span className="flex flex-wrap gap-2">
      {focus.includes('speech') && (
        <span className="rounded-full bg-[#dce8f5] px-3 py-1 text-xs font-bold text-[#2f5a8a]">
          صعوبة الكلام
        </span>
      )}
      {focus.includes('autism') && (
        <span className="rounded-full bg-[#FCE8C3] px-3 py-1 text-xs font-bold text-[#7A5212]">
          التوحد
        </span>
      )}
    </span>
  )
}

function FocusChips({ value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2.5" role="group" aria-label="احتياج الطفل">
      {Object.values(FOCUS).map((item) => (
        <button
          key={item.id}
          type="button"
          aria-pressed={value === item.id}
          onClick={() => onChange(item.id)}
          className={`cursor-pointer rounded-2xl border px-4 py-2.5 text-sm font-bold transition ${
            value === item.id
              ? 'border-[#4376ad] bg-[#dce8f5] text-[#2f5a8a]'
              : 'border-[#e1e7ef] bg-white text-[#5b6878] hover:border-[#4376ad]/50'
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}

export function ParentHome() {
  const family = useFamily()
  const [focus, setFocus] = useState(family.focus)
  const chosen = specialistById(family.chosenId)
  const pickFocus = (next) => {
    setFocus(next)
    saveFocus(next)
  }
  return (
    <div className="min-h-dvh bg-[#f3f6fa] text-[#1f2d3d]">
      <div className="mx-auto max-w-[1040px] px-5 pt-5 pb-14">
        <Topbar childLabel={family.childLabel} kidReady={family.kidReady} />
        <section className="grid gap-7 md:grid-cols-[1.35fr_0.95fr] md:items-start">
          <div>
            <p className="m-0 mb-2 text-[13px] font-bold text-[#4376ad]">لولي الأمر</p>
            <h1 className="m-0 mb-3 text-[32px] font-bold leading-[1.3] text-[#1f2d3d] md:text-[38px]">
              إنتي بتختاري<br />الأخصائي لطفلك
            </h1>
            <p className="m-0 mb-5 text-base leading-[1.8] text-[#5b6878]">
              تواصُل للأطفال اللي عندهم صعوبة في الكلام، وللأطفال التوحديين.
              الطفل بيلعب في مساحة هادية، والقرار مين يتابعه يفضل عندك.
            </p>
            <FocusChips value={focus} onChange={pickFocus} />
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                className="inline-flex items-center justify-center rounded-2xl bg-[#4376ad] px-5 py-3 text-[15px] font-bold text-white no-underline transition hover:bg-[#2f5a8a]"
                to={`/parent/specialists?focus=${focus}`}
              >
                شوفي الأخصائيين
              </Link>
              {!family.child && (
                <Link
                  className="inline-flex items-center justify-center rounded-2xl border-2 border-[#4376ad] bg-transparent px-5 py-2.5 text-[15px] font-bold text-[#2f5a8a] no-underline transition hover:bg-[#dce8f5]/50"
                  to="/child"
                >
                  أضيفي بيانات الطفل
                </Link>
              )}
            </div>
          </div>
          <aside className="flex flex-col gap-3 rounded-[24px] border border-[#e1e7ef] bg-white p-6">
            <p className="m-0 text-[13px] font-bold text-[#4376ad]">الطفل</p>
            <h2 className="m-0 text-xl font-bold text-[#1f2d3d]">{family.child || 'لسه مفيش طفل مضاف'}</h2>
            {family.age != null && <p className="m-0 text-sm text-[#5b6878]">حوالي {ar(family.age)} سنة</p>}
            <Tags focus={['speech', 'autism']} />
            <p className="m-0 text-sm leading-relaxed text-[#5b6878]">
              التركيز دلوقتي: {FOCUS[focus].label}. تقدري تغيّريه والاختيار يفضل بإيدك.
            </p>
            {chosen ? (
              <div className="mt-1 flex flex-col gap-1 rounded-2xl border border-[#4376ad]/30 bg-[#dce8f5]/55 p-4">
                <span className="text-xs font-bold text-[#2f5a8a]">الأخصائي المختار</span>
                <b className="text-base font-bold text-[#1f2d3d]">{chosen.name}</b>
                <small className="text-[13px] text-[#5b6878]">{chosen.title}</small>
                <Link to="/parent/specialists" className="mt-1 text-sm font-bold text-[#2f5a8a] no-underline hover:underline">
                  تغيير الاختيار
                </Link>
              </div>
            ) : (
              <p className="m-0 text-sm text-[#5b6878]">لسه مختارتِش أخصائي ل{family.childLabel}.</p>
            )}
          </aside>
        </section>

        <ol className="my-10 grid list-none gap-4 p-0 md:grid-cols-3">
          <li className="flex flex-col gap-1.5 rounded-[22px] border border-[#e1e7ef] bg-white p-5">
            <span className="mb-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#dce8f5] text-sm font-bold text-[#2f5a8a]">١</span>
            <b className="text-base font-bold text-[#1f2d3d]">حددي الاحتياج</b>
            <small className="text-[13px] text-[#5b6878]">كلام، توحد، أو الاتنين مع بعض</small>
          </li>
          <li className="flex flex-col gap-1.5 rounded-[22px] border border-[#e1e7ef] bg-white p-5">
            <span className="mb-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#dce8f5] text-sm font-bold text-[#2f5a8a]">٢</span>
            <b className="text-base font-bold text-[#1f2d3d]">قارني بهدوء</b>
            <small className="text-[13px] text-[#5b6878]">الأسلوب، أول جلسة، ودورك فيها</small>
          </li>
          <li className="flex flex-col gap-1.5 rounded-[22px] border border-[#e1e7ef] bg-white p-5">
            <span className="mb-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#dce8f5] text-sm font-bold text-[#2f5a8a]">٣</span>
            <b className="text-base font-bold text-[#1f2d3d]">ثبّتي الاختيار</b>
            <small className="text-[13px] text-[#5b6878]">أخصائي واحد يتابع {family.childLabel} بإذنك</small>
          </li>
        </ol>

        <section>
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="m-0 text-xl font-bold text-[#1f2d3d]">لمحة من الأخصائيين</h2>
            <Link to={`/parent/specialists?focus=${focus}`} className="text-sm font-bold text-[#2f5a8a] no-underline hover:underline">
              كل القائمة
            </Link>
          </div>
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {specialistsFor(focus).slice(0, 4).map((person) => (
              <Link
                key={person.id}
                className="flex items-center gap-3 rounded-[20px] border border-[#e1e7ef] bg-white p-4 text-right text-[#1f2d3d] no-underline transition hover:border-[#4376ad]"
                to={`/parent/specialists/${person.id}`}
              >
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#dce8f5] text-lg font-bold text-[#2f5a8a]"
                  aria-hidden="true"
                >
                  {person.letter}
                </span>
                <span className="flex flex-col gap-0.5">
                  <b className="text-[15px] font-bold text-[#1f2d3d]">{person.name}</b>
                  <small className="text-xs leading-relaxed text-[#5b6878]">{person.style}</small>
                </span>
              </Link>
            ))}
          </div>
        </section>

        {family.kidReady && (
          <section className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[24px] border border-[#e1e7ef] bg-[#EAF4F2] p-6 md:flex-row md:items-center">
            <div>
              <b className="block text-base font-bold text-[#1f2d3d]">مساحة {family.childLabel} منفصلة</b>
              <p className="mt-1 mb-0 text-sm text-[#5b6878]">
                ألعاب ومشاعر وهدوء، من غير قوائم ولا قرارات. الاختيار مش موجود في صفحة الطفل.
              </p>
            </div>
            <Link
              className="inline-flex shrink-0 items-center justify-center rounded-2xl border-2 border-[#4376ad] bg-white px-5 py-2.5 text-[15px] font-bold text-[#2f5a8a] no-underline transition hover:bg-[#dce8f5]/50"
              to="/kid"
            >
              افتحي مساحة الطفل
            </Link>
          </section>
        )}
      </div>
    </div>
  )
}

export function SpecialistList() {
  const family = useFamily()
  const [params, setParams] = useSearchParams()
  const requested = params.get('focus')
  const focus = FOCUS[requested] ? requested : family.focus
  const people = specialistsFor(focus)
  const setFocus = (next) => {
    saveFocus(next)
    setParams({ focus: next })
  }
  return (
    <div className="min-h-dvh bg-[#f3f6fa] text-[#1f2d3d]">
      <div className="mx-auto max-w-[1040px] px-5 pt-5 pb-14">
        <Topbar childLabel={family.childLabel} kidReady={family.kidReady} />
        <p className="m-0 mb-2 text-[13px] font-bold text-[#4376ad]">الاختيار</p>
        <h1 className="m-0 mb-2 text-[28px] font-bold text-[#1f2d3d]">أخصائيين مناسبين ل{family.childLabel}</h1>
        <p className="m-0 mb-5 text-base leading-[1.8] text-[#5b6878]">
          كل بطاقة فيها الأسلوب، وأول جلسة هتمشي إزاي. الاختيار بيتأكد من صفحة الأخصائي.
        </p>
        <FocusChips value={focus} onChange={setFocus} />
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {people.map((person) => (
            <article
              key={person.id}
              className={`flex flex-col gap-3.5 rounded-[24px] border bg-white p-6 ${
                person.id === family.chosenId
                  ? 'border-2 border-[#4376ad] ring-2 ring-[#4376ad]/15'
                  : 'border-[#e1e7ef]'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <span
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#dce8f5] text-xl font-bold text-[#2f5a8a]"
                  aria-hidden="true"
                >
                  {person.letter}
                </span>
                <div>
                  <h2 className="m-0 text-lg font-bold text-[#1f2d3d]">{person.name}</h2>
                  <p className="mt-0.5 mb-0 text-[13px] text-[#5b6878]">
                    {person.title} · {ar(person.years)} سنة · {person.mode}
                  </p>
                </div>
              </div>
              <Tags focus={person.focus} />
              <p className="m-0 text-[15px] leading-relaxed text-[#1f2d3d]">{person.style}</p>
              <p className="m-0 rounded-xl bg-[#f3f6fa] px-3.5 py-2.5 text-sm font-medium text-[#2f5a8a]">
                مناسب {person.fit}
              </p>
              <div className="mt-auto flex flex-wrap gap-2.5 pt-2">
                <Link
                  className="inline-flex flex-1 items-center justify-center rounded-2xl border-2 border-[#4376ad] bg-transparent px-4 py-2.5 text-[15px] font-bold text-[#2f5a8a] no-underline transition hover:bg-[#dce8f5]/50"
                  to={`/parent/specialists/${person.id}`}
                >
                  التفاصيل
                </Link>
                <Link
                  className="inline-flex flex-1 items-center justify-center rounded-2xl bg-[#4376ad] px-4 py-3 text-[15px] font-bold text-white no-underline transition hover:bg-[#2f5a8a]"
                  to={`/parent/specialists/${person.id}`}
                >
                  {person.id === family.chosenId ? 'الاختيار الحالي' : 'كملي للاختيار'}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

export function SpecialistProfile() {
  const { id } = useParams()
  const navigate = useNavigate()
  const family = useFamily()
  const person = specialistById(id)
  if (!person) {
    return (
      <div className="min-h-dvh bg-[#f3f6fa] text-[#1f2d3d]">
        <div className="mx-auto max-w-[1040px] px-5 pt-5 pb-14">
          <Topbar childLabel={family.childLabel} kidReady={family.kidReady} />
          <h1 className="m-0 mb-4 text-[28px] font-bold text-[#1f2d3d]">الأخصائي مش موجود</h1>
          <Link
            className="inline-flex items-center justify-center rounded-2xl bg-[#4376ad] px-5 py-3 text-[15px] font-bold text-white no-underline transition hover:bg-[#2f5a8a]"
            to="/parent/specialists"
          >
            الرجوع للقائمة
          </Link>
        </div>
      </div>
    )
  }
  const choose = () => {
    saveSpecialist(person)
    navigate('/parent')
  }
  const already = family.chosenId === person.id
  return (
    <div className="min-h-dvh bg-[#f3f6fa] text-[#1f2d3d]">
      <div className="mx-auto max-w-[740px] px-5 pt-5 pb-14">
        <Topbar childLabel={family.childLabel} kidReady={family.kidReady} />
        <Link className="inline-flex items-center gap-1.5 py-2 text-[15px] font-bold text-[#2f5a8a] no-underline hover:underline" to="/parent/specialists">
          رجوع للقائمة
        </Link>
        <article className="mt-3 flex flex-col gap-5 rounded-[26px] border border-[#e1e7ef] bg-white p-6 md:p-8">
          <div className="flex items-center gap-4">
            <span
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#dce8f5] text-xl font-bold text-[#2f5a8a]"
              aria-hidden="true"
            >
              {person.letter}
            </span>
            <div>
              <h1 className="m-0 text-2xl font-bold text-[#1f2d3d]">{person.name}</h1>
              <p className="mt-1 mb-2 text-sm text-[#5b6878]">
                {person.title} · {ar(person.years)} سنوات خبرة · {person.mode}
              </p>
              <Tags focus={person.focus} />
            </div>
          </div>
          <p className="m-0 text-base leading-[1.8] text-[#5b6878]">{person.about}</p>
          <dl className="m-0 grid gap-4 border-y border-[#e1e7ef] py-5">
            <div className="flex flex-col gap-1">
              <dt className="text-sm font-bold text-[#2f5a8a]">أسلوب الجلسة</dt>
              <dd className="m-0 text-[15px] leading-relaxed text-[#1f2d3d]">{person.style}</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-sm font-bold text-[#2f5a8a]">أول جلسة</dt>
              <dd className="m-0 text-[15px] leading-relaxed text-[#1f2d3d]">{person.first}</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-sm font-bold text-[#2f5a8a]">دورك</dt>
              <dd className="m-0 text-[15px] leading-relaxed text-[#1f2d3d]">
                إنتي موجودة، وإنتي اللي بتقرري الأخصائي يكمل مع {family.childLabel} ولا لأ.
              </dd>
            </div>
          </dl>
          <button
            type="button"
            onClick={choose}
            className="w-full cursor-pointer rounded-2xl border-0 bg-[#4376ad] px-5 py-3.5 text-base font-bold text-white transition hover:bg-[#2f5a8a]"
          >
            {already ? `الاستمرار مع ${person.name}` : `اختاري ${person.name} ل${family.childLabel}`}
          </button>
        </article>
      </div>
    </div>
  )
}

export function SpecialistHome() {
  const family = useFamily()
  const name = family.session?.name || 'أخصائي'
  return (
    <div className="min-h-dvh bg-[#f3f6fa] text-[#1f2d3d]">
      <div className="mx-auto max-w-[740px] px-5 pt-5 pb-14">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#e1e7ef] pb-4">
          <Brand />
          <nav className="flex flex-wrap items-center gap-5 text-[15px] font-bold">
            <Link to="/welcome" className="text-[#5b6878] no-underline transition hover:text-[#2f5a8a]">
              الحساب
            </Link>
          </nav>
        </header>
        <p className="m-0 mb-2 text-[13px] font-bold text-[#4376ad]">حساب الأخصائي</p>
        <h1 className="m-0 mb-3 text-[28px] font-bold text-[#1f2d3d]">أهلاً {name}</h1>
        <p className="m-0 mb-6 text-base leading-[1.8] text-[#5b6878]">
          أولياء الأمور هم اللي بيختاروا الأخصائي للطفل من صفحة تواصُل. الأطفال اللي عندهم صعوبة في الكلام أو توحد مش بيفتحوا القائمة دي.
        </p>
        <Link
          className="inline-flex items-center justify-center rounded-2xl border-2 border-[#4376ad] bg-transparent px-5 py-2.5 text-[15px] font-bold text-[#2f5a8a] no-underline transition hover:bg-[#dce8f5]/50"
          to="/parent/specialists"
        >
          شوفي الصفحة اللي بيشوفها ولي الأمر
        </Link>
      </div>
    </div>
  )
}