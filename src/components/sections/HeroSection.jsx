import { useState } from 'react'
import HealentraLogo from '../common/HealentraLogo'
import Icon from '../common/Icon'
import { navItems } from '../../data/siteData'

function HeroSection() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#1f1f22] text-white"
    >
      <div className="absolute inset-0">
        <img
          src="/figma/hero-bg.png"
          alt=""
          className="h-full w-full scale-110 object-cover object-center opacity-70 blur-[3px] brightness-[0.45] saturate-75"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,21,41,0.88)_0%,rgba(12,21,41,0.65)_38%,rgba(12,21,41,0.5)_100%)]" />
      </div>

      <header className="relative z-10 border-b border-white/40">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3 px-3 py-3 sm:gap-4 sm:px-4 lg:px-8 xl:px-10">
          <a href="#home" className="shrink-0">
            <HealentraLogo textClassName="text-[#35a9ea]" />
          </a>

          <nav className="hidden items-center gap-5 text-[0.92rem] font-medium text-white/95 xl:flex 2xl:gap-8 2xl:text-[0.98rem]">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`flex items-center gap-1 ${item.accent ? 'text-[#32a9ea]' : ''}`}
              >
                <span>{item.label}</span>
                {item.withChevron ? <Icon name="chevron" className="h-4 w-4" /> : null}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3 lg:gap-4">
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[14px] border border-white/45 bg-white/10 text-white backdrop-blur xl:hidden"
              aria-label="Open navigation menu"
              onClick={() => setIsMenuOpen((value) => !value)}
            >
              <div className="space-y-1.5">
                <span className="block h-0.5 w-5 rounded-full bg-white" />
                <span className="block h-0.5 w-5 rounded-full bg-white" />
                <span className="block h-0.5 w-5 rounded-full bg-white" />
              </div>
            </button>

            <button
              type="button"
              className="hidden h-11 w-11 items-center justify-center rounded-[14px] bg-[#32a9ea] text-white shadow-[0_20px_40px_rgba(6,27,82,0.25)] sm:flex lg:h-12 lg:w-12"
              aria-label="Notifications"
            >
              <div className="relative">
                <Icon name="bell" className="h-5 w-5 lg:h-6 lg:w-6" />
                <span className="absolute -right-0.5 top-0 h-2.5 w-2.5 rounded-full bg-white" />
              </div>
            </button>

            <button
              type="button"
              className="hidden items-center gap-3 rounded-[16px] border border-white/60 bg-white/10 px-3 py-2 backdrop-blur sm:flex"
              aria-label="Profile"
            >
              <img
                src="/figma/faq-doctor.png"
                alt="Profile"
                className="h-9 w-9 rounded-full object-cover object-top lg:h-10 lg:w-10"
              />
              <span className="hidden text-left text-[0.9rem] font-medium text-white lg:block">
                Kimberly
              </span>
            </button>
          </div>
        </div>

        {isMenuOpen ? (
          <div className="border-t border-white/20 bg-[#131a22]/95 px-4 py-4 backdrop-blur xl:hidden">
            <nav className="flex flex-col gap-4 text-base font-medium text-white/95">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={`flex items-center justify-between rounded-xl px-3 py-2 ${item.accent ? 'bg-white/10 text-[#56baf0]' : 'bg-transparent'}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span>{item.label}</span>
                  {item.withChevron ? <Icon name="chevron" className="h-4 w-4" /> : null}
                </a>
              ))}
            </nav>
          </div>
        ) : null}
      </header>

      <div className="relative z-10 mx-auto flex min-h-[470px] max-w-[1240px] flex-col items-center px-4 pb-12 pt-12 text-center sm:min-h-[540px] sm:px-8 sm:pb-14 sm:pt-[4.5rem] lg:min-h-[600px] lg:px-10 lg:pb-[4.5rem] lg:pt-[5.25rem]">
        <div className="flex w-full max-w-[560px] flex-col overflow-hidden rounded-[24px] border border-white/75 bg-black/10 shadow-[0_18px_45px_rgba(5,17,44,0.18)] backdrop-blur sm:rounded-full md:flex-row">
          <div className="flex flex-1 items-center gap-3 border-white/45 px-4 py-3 md:border-r">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/80 text-white sm:h-10 sm:w-10">
              <Icon name="arrow-right" className="h-5 w-5 rotate-180" />
            </span>
            <p className="text-left text-xs leading-6 text-white/95 sm:text-sm sm:leading-7">
              Leader in Medical Practice
              <br />
              Management and Billing
            </p>
          </div>

          <div className="flex flex-1 items-center gap-3 px-4 py-3">
            <div className="flex -space-x-2">
              <img
                src="/figma/doctor-james.png"
                alt=""
                className="h-8 w-8 rounded-full border border-white object-cover sm:h-9 sm:w-9"
              />
              <img
                src="/figma/doctor-john.png"
                alt=""
                className="h-8 w-8 rounded-full border border-white object-cover sm:h-9 sm:w-9"
              />
              <img
                src="/figma/doctor-susan.png"
                alt=""
                className="h-8 w-8 rounded-full border border-white object-cover sm:h-9 sm:w-9"
              />
            </div>
            <p className="text-left text-xs leading-6 text-white/95 sm:text-sm sm:leading-7">
              Trusted by
              <br />
              150,000 providers
            </p>
          </div>
        </div>

        <h1 className="mt-7 max-w-[16ch] text-balance text-[2.05rem] font-semibold leading-[0.98] tracking-[-0.07em] text-white sm:mt-9 sm:max-w-[15ch] sm:text-[2.95rem] md:text-[3.75rem] lg:max-w-[840px] lg:text-[4.85rem]">
          One Platform to Power
          <br />
          Your Entire Practice
        </h1>

        <p className="mt-4 max-w-[38rem] text-balance text-[0.92rem] leading-7 text-white/90 sm:mt-5 sm:text-[0.97rem] sm:leading-8 lg:max-w-[720px] lg:text-[1.02rem]">
          Healentra unifies care, billing, scheduling, and more in one platform.
          With built-in AI, it streamlines notes, manages reviews, and automates
          routine administrative tasks.
        </p>
      </div>
    </section>
  )
}

export default HeroSection
