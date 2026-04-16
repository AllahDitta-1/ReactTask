import { useState } from 'react'
import HealentraLogo from '../common/HealentraLogo'
import Icon from '../common/Icon'
import { footerLinks, footerServices } from '../../data/siteData'

const socialIcons = ['facebook', 'twitter', 'instagram', 'instagram']

function FooterSection() {
  const [footerEmail, setFooterEmail] = useState('')
  const [footerNotice, setFooterNotice] = useState({
    type: '',
    text: '',
  })

  function handleFooterSubmit(event) {
    event.preventDefault()

    const normalizedEmail = footerEmail.trim()
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)

    if (!isValidEmail) {
      setFooterNotice({
        type: 'error',
        text: 'Please enter a valid email address.',
      })
      return
    }

    setFooterNotice({
      type: 'success',
      text: 'Thanks. We will contact you soon.',
    })
    setFooterEmail('')
  }

  return (
    <footer id="contact" className="bg-[#202020] text-white">
      <div className="mx-auto grid max-w-[1240px] gap-7 px-4 py-10 sm:px-8 md:grid-cols-2 lg:gap-8 lg:px-10 lg:py-12 xl:grid-cols-[1.25fr_0.95fr_0.95fr_1fr]">
        <div>
          <a href="#home" className="inline-flex">
            <HealentraLogo compact textClassName="text-[#35a9ea]" />
          </a>
          <p className="mt-3 max-w-[380px] text-[0.88rem] leading-6 text-white/80 sm:mt-4 sm:text-[0.92rem] sm:leading-7">
            At Healentra, we provide the best online doctor consultation tailored
            to your needs. Our platform connects you with trusted healthcare
            professionals
          </p>

          <form className="mt-5 max-w-[360px] sm:mt-6" onSubmit={handleFooterSubmit}>
            <div className="flex items-center rounded-[14px] border border-white/60 px-3">
              <input
                type="email"
                placeholder="Email"
                value={footerEmail}
                onChange={(event) => {
                  setFooterEmail(event.target.value)
                  if (footerNotice.text) {
                    setFooterNotice({ type: '', text: '' })
                  }
                }}
                className="h-11 flex-1 bg-transparent text-[0.9rem] text-white outline-none placeholder:text-white/80 sm:h-12 sm:text-[0.95rem]"
              />
              <button
                type="submit"
                className="flex h-9 w-9 items-center justify-center text-[#94ce39] sm:h-10 sm:w-10"
                aria-label="Submit email"
              >
                <Icon name="arrow-right" className="h-6 w-6" />
              </button>
            </div>
            {footerNotice.text ? (
              <p
                className={`mt-2 text-[0.82rem] leading-6 ${footerNotice.type === 'success' ? 'text-[#94ce39]' : 'text-[#f6b6b6]'}`}
                aria-live="polite"
              >
                {footerNotice.text}
              </p>
            ) : null}
          </form>
        </div>

        <div>
          <h3 className="text-[1.12rem] font-semibold tracking-[-0.04em] text-white sm:text-[1.28rem]">
            Our Services
          </h3>
          <ul className="mt-3 space-y-2 text-[0.88rem] leading-7 text-white/80 sm:mt-4 sm:space-y-2.5 sm:text-[0.92rem] sm:leading-7">
            {footerServices.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="transition-colors duration-200 hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[1.12rem] font-semibold tracking-[-0.04em] text-white sm:text-[1.28rem]">
            Quick Links
          </h3>
          <ul className="mt-3 space-y-2 text-[0.88rem] leading-7 text-white/80 sm:mt-4 sm:space-y-2.5 sm:text-[0.92rem] sm:leading-7">
            {footerLinks.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="transition-colors duration-200 hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[1.12rem] font-semibold tracking-[-0.04em] text-white sm:text-[1.28rem]">
            Contact
          </h3>
          <div className="mt-3 space-y-3 text-[0.88rem] leading-7 text-white/80 sm:mt-4 sm:space-y-4 sm:text-[0.92rem] sm:leading-7">
            <p>
              <a
                href="tel:+923041234567"
                className="transition-colors duration-200 hover:text-white"
              >
                +923041234567
              </a>
            </p>
            <p>
              <a
                href="mailto:favorite@doctor.com"
                className="transition-colors duration-200 hover:text-white"
              >
                favorite@doctor.com
              </a>
            </p>
            <p>
              Glassplace, Near
              <br />
              Cool Avenue, Boson
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-[#94ce39] sm:mt-5">
            {socialIcons.map((icon, index) => (
              <span
                key={`${icon}-${index}`}
                className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#94ce39] sm:h-10 sm:w-10"
              >
                <Icon name={icon} className="h-4 w-4 sm:h-5 sm:w-5" />
              </span>
            ))}
          </div>
        </div>
      </div>

      <div id="legal" className="bg-[#94ce39]">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-2.5 px-4 py-3 text-center text-[0.82rem] text-white sm:px-8 sm:text-[0.88rem] md:flex-row md:items-center md:justify-between md:text-left lg:px-10">
          <p>&copy; 2025 TeleMedLine. All rights reserved</p>
          <div className="flex flex-wrap items-center justify-center gap-4 md:justify-end md:gap-6">
            <a href="#home">Terms of Service</a>
            <a href="#home">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default FooterSection
