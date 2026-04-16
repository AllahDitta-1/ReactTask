import SectionTitle from '../common/SectionTitle'
import { doctors } from '../../data/siteData'

function DoctorsSection() {
  return (
    <section id="doctors" className="bg-white py-14 lg:py-16">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-8 lg:px-10">
        <SectionTitle
          title="Experienced Doctors, Exceptional Care"
          description="Our team of highly qualified doctors brings years of expertise to deliver trusted, personalized care for every patient"
          center
        />

        <div className="mt-24 grid gap-10 sm:mt-28 md:grid-cols-2 xl:mt-32 xl:grid-cols-3 xl:gap-8">
          {doctors.map((doctor, index) => (
            <article
              key={doctor.name}
              className="relative mx-auto w-full max-w-[20.5rem] rounded-[22px] bg-white px-4 pb-6 pt-[6.75rem] text-center shadow-[0_18px_40px_rgba(7,28,82,0.08)] ring-1 ring-[#eef2f8] sm:px-5 sm:pb-7 sm:pt-[8.9rem] sm:rounded-[24px]"
            >
              <div className="absolute left-1/2 top-0 h-[170px] w-[170px] -translate-x-1/2 -translate-y-[40%] overflow-hidden rounded-full bg-[#dbf1ff] shadow-[0_12px_36px_rgba(7,28,82,0.08)] ring-1 ring-[#d2e8f7] sm:h-[220px] sm:w-[220px] sm:-translate-y-[42%]">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className={`h-full w-full object-cover ${index === 1 ? 'scale-[1.02]' : ''}`}
                />
              </div>

              <h3 className="text-balance text-[1.12rem] font-semibold tracking-[-0.05em] text-[#061b52] sm:text-[1.35rem]">
                {doctor.name}
              </h3>
              <p className="mt-1.5 text-balance text-[0.84rem] leading-6 text-[#061b52] sm:mt-2 sm:text-[0.9rem] sm:leading-7">
                {doctor.role}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default DoctorsSection
