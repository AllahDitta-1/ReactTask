import { useState } from 'react'
import Icon from '../common/Icon'
import SectionTitle from '../common/SectionTitle'
import { faqs } from '../../data/siteData'

function FaqSection() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <section id="faq" className="bg-white py-14 lg:py-16">
      <div className="mx-auto grid max-w-[1240px] gap-8 px-4 sm:px-8 lg:gap-8 lg:px-10 xl:grid-cols-[1.08fr_0.92fr]">
        <div>
          <SectionTitle
            title="Frequently Asked Questions"
            description="From your first consultation to ongoing support, we guide you every step of the way toward better health and well-being"
          />

          <div className="mt-8 space-y-4 sm:mt-10 sm:space-y-5">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index

              return (
                <article
                  key={`${faq.question}-${index}`}
                  className={`rounded-[18px] border px-4 transition-all duration-200 sm:rounded-[20px] sm:px-6 ${isOpen ? 'border-[#d9ebc3] bg-[#e5f3cc] py-5 shadow-[0_18px_40px_rgba(7,28,82,0.08)] sm:py-7' : 'border-[#d7dbe5] bg-white py-4 shadow-[0_10px_28px_rgba(7,28,82,0.04)] sm:py-5'}`}
                >
                  <button
                    type="button"
                    className="flex w-full items-start justify-between gap-4 text-left sm:gap-6"
                    onClick={() => setOpenFaq(index)}
                    aria-expanded={isOpen}
                  >
                    <span
                      className={`text-balance font-semibold tracking-[-0.04em] ${isOpen ? 'text-[1.08rem] text-[#061b52] sm:text-[1.32rem]' : 'text-[1rem] text-[#061b52] sm:text-[1.18rem]'}`}
                    >
                      {faq.question}
                    </span>
                    <span
                      className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[3px] sm:h-12 sm:w-12 ${isOpen ? 'border-[#31a9eb] text-[#31a9eb]' : 'border-[#94ce39] text-[#94ce39]'}`}
                    >
                      <Icon
                        name={isOpen ? 'arrow-up' : 'arrow-down'}
                        className="h-4 w-4 sm:h-5 sm:w-5"
                      />
                    </span>
                  </button>

                  {isOpen ? (
                    <p className="mt-4 max-w-[760px] text-[0.88rem] leading-7 text-[#061b52] sm:mt-5 sm:text-[0.94rem] sm:leading-[1.7]">
                      {faq.answer}
                    </p>
                  ) : null}
                </article>
              )
            })}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-4">
          <div className="space-y-4">
            <div className="overflow-hidden rounded-[22px] border border-[#e5eef7] bg-[#1199cb] shadow-[0_18px_34px_rgba(7,28,82,0.08)]">
              <img
                src="/figma/faq-doctor.png"
                alt="Doctor pointing while holding a tablet"
                className="aspect-[4/5] w-full object-cover object-center"
              />
            </div>
            <div className="overflow-hidden rounded-[22px] border border-[#e5eef7] bg-[#f7fbff] shadow-[0_18px_34px_rgba(7,28,82,0.08)]">
              <img
                src="/figma/doctor-john-rect2.png"
                alt="Doctor portrait"
                className="aspect-[1.06] w-full object-cover object-center"
              />
            </div>
          </div>

          <div className="space-y-4 pt-0 sm:pt-12">
            <div className="overflow-hidden rounded-[22px] border border-[#e5eef7] bg-[#f7fbff] shadow-[0_18px_34px_rgba(7,28,82,0.08)]">
              <img
                src="/figma/faq-question.png"
                alt="Doctor holding a magnifying glass over a question mark"
                className="aspect-[4/5] w-full object-cover object-center"
              />
            </div>
            <div className="flex aspect-[1.06] items-end justify-center overflow-hidden rounded-[22px] border border-[#e5eef7] bg-[#f1f3f6] p-2 shadow-[0_18px_34px_rgba(7,28,82,0.08)] sm:p-3">
              <img
                src="/figma/faq-standing.png"
                alt="Standing doctor"
                className="h-full w-full object-contain object-bottom"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FaqSection
