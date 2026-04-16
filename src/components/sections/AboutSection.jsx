import Icon from '../common/Icon'

const highlights = [
  {
    title: 'All Types of Doctors',
    description: 'Comprehensive care with doctors from every specialty.',
  },
  {
    title: 'Get an E-Prescription',
    description:
      'Quickly receive secure e-prescriptions from licensed doctors, anytime, anywhere.',
  },
]

const metrics = [
  { label: 'Save More Times', value: '92%', width: 'w-[78%]' },
  { label: 'Satisfied Patients', value: '88%', width: 'w-[80%]' },
]

function AboutSection() {
  return (
    <section id="about" className="bg-white">
      <div className="mx-auto grid max-w-[1240px] gap-6 px-4 py-10 sm:px-8 lg:grid-cols-[0.94fr_1.06fr] lg:gap-8 lg:px-10 lg:py-16">
        <div className="relative min-h-[230px] overflow-hidden rounded-bl-[24px] rounded-tr-[60px] border-r-[4px] border-[#33aceb] bg-[#eff7fb] shadow-[0_28px_60px_rgba(9,26,73,0.1)] sm:min-h-[320px] sm:rounded-bl-[36px] sm:rounded-tr-[120px] sm:border-r-[5px]">
          <img
            src="/figma/about-laptop.png"
            alt="Doctor consultation on laptop"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          <h2 className="max-w-[680px] text-balance text-[1.85rem] font-semibold leading-[1.08] tracking-[-0.06em] text-[#061b52] sm:text-[2.3rem] lg:text-[3.35rem]">
            We Provide Best Online
            <br />
            Doctor Consultation For You
          </h2>

          <p className="mt-4 max-w-[700px] text-pretty text-[0.92rem] leading-7 text-[#a7afc4] sm:mt-5 sm:text-[0.97rem] sm:leading-[1.8]">
            At Healentra, we provide the best online doctor consultation tailored
            to your needs. Our platform connects you with trusted healthcare
            professionals, making it easy to access expert medical advice,
            prescriptions, and care - all from the comfort of your home.
          </p>

          <div className="mt-6 grid gap-5 sm:mt-8 md:grid-cols-2">
            {highlights.map((item) => (
              <div key={item.title} className="space-y-3">
                <div className="flex items-center gap-3 text-[0.98rem] font-semibold text-[#061b52] sm:text-[1.02rem]">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#34a9ea] text-[#34a9ea]">
                    <Icon name="check" className="h-4 w-4" />
                  </span>
                  <span>{item.title}</span>
                </div>
                <p className="max-w-[390px] text-[0.9rem] leading-7 text-[#a7afc4] sm:text-[0.95rem] sm:leading-8">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-5 sm:mt-8 md:grid-cols-2">
            {metrics.map((metric) => (
              <div key={metric.label}>
                <div className="mb-2.5 flex items-center justify-between gap-4 text-[0.98rem] font-medium text-[#061b52] sm:text-[1.02rem]">
                  <span>{metric.label}</span>
                  <span className="text-[#a7afc4]">{metric.value}</span>
                </div>
                <div className="h-3 rounded-full bg-[#e6e6ea]">
                  <div className={`h-full rounded-full bg-[#94ce39] ${metric.width}`} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 sm:mt-8">
            <a
              href="#services"
              className="inline-flex w-full items-center justify-center rounded-[16px] bg-[#31a9eb] px-6 py-3.5 text-base font-semibold text-white shadow-[0_20px_45px_rgba(49,169,235,0.25)] sm:w-auto sm:px-9 sm:py-4 sm:text-[1.02rem]"
            >
              About Us
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
