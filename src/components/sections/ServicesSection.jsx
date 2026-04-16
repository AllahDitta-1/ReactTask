import Icon from '../common/Icon'
import SectionTitle from '../common/SectionTitle'
import { serviceCards, stats } from '../../data/siteData'

function getDescriptionStyle(title) {
  if (title === 'Stress and Mental Health') {
    return {
      display: '-webkit-box',
      WebkitBoxOrient: 'vertical',
      WebkitLineClamp: 13,
      overflow: 'hidden',
    }
  }

  if (title === 'Primary Care') {
    return {
      display: '-webkit-box',
      WebkitBoxOrient: 'vertical',
      WebkitLineClamp: 10,
      overflow: 'hidden',
    }
  }

  return {
    display: '-webkit-box',
    WebkitBoxOrient: 'vertical',
    WebkitLineClamp: 5,
    overflow: 'hidden',
  }
}

function ServicesSection() {
  return (
    <section id="services" className="bg-[#e5f3cc] py-14 lg:py-16">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-8 lg:px-10">
        <p className="text-center text-[1.05rem] font-semibold tracking-[-0.03em] text-[#061b52] sm:text-[1.2rem] lg:text-[1.35rem]">
          Trusted by healthcare providers across specialties
        </p>

        <div className="mt-7 grid gap-4 sm:mt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-[18px] border border-[#d7dbe5] bg-white px-5 py-5 text-center shadow-[0_14px_30px_rgba(7,28,82,0.06)] sm:px-6 sm:py-6"
            >
              <div className="text-[2.05rem] font-semibold tracking-[-0.06em] text-[#34a9ea] sm:text-[2.55rem]">
                {stat.value}
              </div>
              <div className="mt-1.5 text-[0.84rem] font-medium text-[#a7afc4] sm:text-[0.92rem]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-[4rem] max-w-[860px] text-center">
          <SectionTitle
            title="Healentra Clinical Care Services"
            description="Providing comprehensive, patient-centered medical care with expertise and compassion, Healentra Clinical Care Services is committed to supporting your health and well-being at every stage of life."
            center
          />
        </div>

        <div className="mx-auto mt-8 grid max-w-[1160px] gap-4 md:grid-cols-2 lg:mt-12 lg:auto-rows-[215px] lg:grid-cols-3 lg:gap-5 xl:auto-rows-[228px]">
          {serviceCards.map((card) => {
            const isGreenCard = card.tone === 'green'
            const cardClasses = isGreenCard
              ? 'border-[#94ce39] bg-[#94ce39] text-white shadow-[0_22px_44px_rgba(34,48,84,0.18)]'
              : 'border-[#dfe3ea] bg-white text-[#061b52] shadow-[0_18px_40px_rgba(7,28,82,0.08)]'

            return (
              <article
                key={card.title}
                id={card.id}
                className={`h-full overflow-hidden rounded-[20px] border p-4 sm:p-5 lg:p-6 ${cardClasses} ${card.layout}`}
              >
                <div
                  className={`mb-4 flex h-10 w-10 items-center justify-center rounded-[12px] ${isGreenCard ? 'bg-white/15 text-white' : 'bg-[#f4fbff] text-[#33a9ea]'} sm:mb-5 sm:h-12 sm:w-12 sm:rounded-[14px]`}
                >
                  <Icon name={card.icon} className="h-6 w-6 sm:h-7 sm:w-7" />
                </div>
                <h3
                  className={`max-w-[250px] text-balance text-[1.2rem] font-semibold tracking-[-0.05em] sm:text-[1.35rem] ${isGreenCard ? 'text-white' : 'text-[#1aa4cf]'}`}
                >
                  {card.title}
                </h3>
                <p
                  className={`mt-2.5 text-[0.86rem] leading-6 sm:text-[0.92rem] sm:leading-7 ${isGreenCard ? 'text-white/95' : 'text-[#a0a8be]'}`}
                  style={getDescriptionStyle(card.title)}
                >
                  {card.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
