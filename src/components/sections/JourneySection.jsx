import Icon from '../common/Icon'
import SectionTitle from '../common/SectionTitle'
import { journeySteps } from '../../data/siteData'

function JourneySection() {
  return (
    <section id="journey" className="bg-white py-14 lg:py-16">
      <div className="mx-auto grid max-w-[1240px] gap-8 px-4 sm:px-8 lg:gap-10 lg:px-10 xl:grid-cols-[1.02fr_0.98fr]">
        <div>
          <SectionTitle
            title="Your Journey with Us"
            description="From your first consultation to ongoing support, we guide you every step of the way toward better health and well-being"
          />

          <div className="relative mt-8 sm:mt-10">
            <div className="absolute left-[1.55rem] top-7 hidden h-[calc(100%-3.5rem)] w-[4px] rounded-full bg-[#d7dbe5] sm:block lg:left-[2.25rem]" />
            {journeySteps.map((step, index) => (
              <div
                key={step.title}
                className={`relative flex items-start gap-4 sm:gap-5 ${index === journeySteps.length - 1 ? '' : 'pb-7 sm:pb-8'}`}
              >
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-4 border-white shadow-[0_10px_24px_rgba(7,28,82,0.08)] sm:h-[64px] sm:w-[64px]">
                  <div
                    className={`flex h-full w-full items-center justify-center rounded-full ${step.active ? 'bg-[#94ce39] text-white' : 'bg-[#eef7ff] text-[#31a9eb]'}`}
                  >
                    <Icon name={step.icon} className="h-6 w-6 sm:h-8 sm:w-8" />
                  </div>
                </div>

                <div className="pt-1">
                  <h3 className="text-[1.08rem] font-medium tracking-[-0.05em] text-[#061b52] sm:text-[1.22rem] lg:text-[1.45rem]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 max-w-[620px] text-[0.9rem] leading-7 text-[#a7afc4] sm:text-[0.95rem] sm:leading-[1.8]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative min-h-[320px] rounded-[24px] pb-20 sm:min-h-[440px] sm:rounded-[34px] sm:pb-24 xl:min-h-[580px]">
          <div className="absolute right-0 top-0 h-full w-full overflow-hidden rounded-[24px] bg-[#f7fbff] shadow-[0_24px_55px_rgba(9,26,73,0.12)] sm:rounded-[32px]">
            <img
              src="/figma/journey-main-clean3.png"
              alt="Doctor smiling during an online consultation"
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="absolute left-4 top-4 rounded-full bg-[#94ce39] px-4 py-2.5 text-[0.82rem] font-semibold text-white shadow-[0_18px_40px_rgba(148,206,57,0.32)] sm:left-6 sm:top-6 sm:px-6 sm:py-3 sm:text-[0.95rem] xl:left-0 xl:top-32 xl:px-6 xl:py-3.5 xl:text-[1rem]">
            Get Your Doctor
          </div>

          <div className="absolute bottom-0 left-4 w-[180px] max-w-[76%] translate-y-1/2 overflow-hidden rounded-[16px] border-[4px] border-white bg-white shadow-[0_26px_52px_rgba(7,28,82,0.14)] sm:left-6 sm:w-[220px] sm:rounded-[18px] sm:border-[5px] xl:bottom-8 xl:left-0 xl:w-[270px] xl:max-w-[82%] xl:translate-y-0">
            <img
              src="/figma/journey-card.png"
              alt="Dr. Michael Johnson, MD"
              className="w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default JourneySection
