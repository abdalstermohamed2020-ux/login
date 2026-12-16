import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { getChildren, getSession, setActiveChild } from '../utils/session'

export function GuardianLayout() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const session = getSession()
  const kids = getChildren()

  let savedName = ''
  try {
    savedName = JSON.parse(localStorage.getItem('tawasol_parent_profile') || '{}').name || ''
  } catch {
    savedName = ''
  }
  const displayName = savedName || session?.name || ''

  const handleKidViewClick = () => {
    if (kids.length === 1) setActiveChild(kids[0])
    navigate('/kid')
  }

  const navItemClass = (isActive) =>
    isActive
      ? 'flex w-full cursor-pointer items-center gap-3.5 rounded-2xl border border-[#4376ad] bg-[#dce8f5]/55 px-4 py-4 text-right text-base font-bold text-[#2f5a8a] transition'
      : 'flex w-full cursor-pointer items-center gap-3.5 rounded-2xl border border-[#e1e7ef] bg-[#f8fafc] px-4 py-4 text-right text-base font-bold text-[#1f2d3d] transition hover:border-[#4376ad] hover:bg-[#dce8f5]/45'

  const iconBoxClass = (isActive) =>
    isActive
      ? 'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#4376ad] text-white'
      : 'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#dce8f5] text-[#2f5a8a]'

  const isKidsActive = pathname === '/guardian' || pathname.startsWith('/parent/progress')
  const isSpecialistsActive = pathname === '/parent/specialists'
  const isProfileActive = pathname === '/parent/profile'

  return (
    <div dir="rtl" className="flex min-h-dvh w-full flex-col bg-[#f3f6fa] text-[#1f2d3d] md:flex-row">
      <aside className="flex w-full shrink-0 flex-col border-b border-[#e1e7ef] bg-white p-6 shadow-sm md:sticky md:top-0 md:h-dvh md:w-[320px] md:border-b-0 md:border-l md:p-8 lg:w-[360px]">
        <div className="mb-7 border-b border-[#e1e7ef] pb-5">
          <span className="text-sm font-bold text-[#4376ad]">تواصُل</span>
          <h2 className="mt-1 mb-0 text-2xl font-bold text-[#1f2d3d]">لوحة ولي الأمر</h2>
          {displayName && (
            <p className="mt-1.5 mb-0 text-sm text-[#5b6878]">أهلاً، {displayName}</p>
          )}
        </div>

        <nav className="flex flex-col gap-3.5" aria-label="قائمة ولي الأمر">
          <button
            type="button"
            aria-current={isKidsActive ? 'page' : undefined}
            onClick={() => navigate('/guardian')}
            className={navItemClass(isKidsActive)}
          >
            <span className={iconBoxClass(isKidsActive)}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" />
              </svg>
            </span>
            <span>أطفالي</span>
          </button>

          <button
            type="button"
            aria-current={isSpecialistsActive ? 'page' : undefined}
            onClick={() => navigate('/parent/specialists')}
            className={navItemClass(isSpecialistsActive)}
          >
            <span className={iconBoxClass(isSpecialistsActive)}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </span>
            <span>الأخصائيين على المنصة</span>
          </button>

          <button
            type="button"
            aria-current={isProfileActive ? 'page' : undefined}
            onClick={() => navigate('/parent/profile')}
            className={navItemClass(isProfileActive)}
          >
            <span className={iconBoxClass(isProfileActive)}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="8" r="4" />
                <path d="M20 21a8 8 0 0 0-16 0" />
              </svg>
            </span>
            <span>الملف الشخصي</span>
          </button>

          <button
            type="button"
            onClick={handleKidViewClick}
            className={navItemClass(false)}
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF1C9] text-[#9A6B16]">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                <line x1="9" y1="9" x2="9.01" y2="9" />
                <line x1="15" y1="9" x2="15.01" y2="9" />
              </svg>
            </span>
            <span>واجهة الطفل</span>
          </button>
        </nav>
      </aside>

      <main className="flex flex-1 flex-col p-6 md:p-10 lg:p-12">
        <Outlet />
      </main>
    </div>
  )
}