import Icon from '../common/Icon'
import SectionTitle from '../common/SectionTitle'
import { platformSteps } from '../../data/siteData'

function PlatformSection() {
  return (
    <section
      id="platform"
      className="relative overflow-hidden bg-[#061b52] py-16 text-white lg:py-20"
    >
      <div className="pointer-events-none absolute left-10 top-16 hidden text-white/10 lg:block">
        <Icon name="stethoscope" className="h-32 w-32" />
      </div>

      <div className="mx-auto max-w-[1240px] px-4 sm:px-8 lg:px-10">
        <SectionTitle
          title="Complete Care, All in One Place"
          description="Unlike most EHRs that end with clinical notes, Tebra goes beyond - integrating your EHR with billing, scheduling, and reputation management tools that seamlessly work together."
          center
          dark
        />

        <div className="relative mt-8 lg:mt-12">
          <div className="absolute left-[8%] right-[8%] top-10 hidden border-t-2 border-dashed border-white/50 xl:block" />

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-5 xl:gap-8">
            {platformSteps.map((step) => (
              <div key={step.title} className="relative text-center xl:text-left">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#94ce39] xl:mx-0">
                  <Icon name={step.icon} className="h-9 w-9" />
                </div>
                <p className="mx-auto mt-4 max-w-[220px] text-balance text-[0.92rem] leading-[1.7] text-white/95 xl:mx-0 xl:max-w-none">
                  {step.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default PlatformSection
