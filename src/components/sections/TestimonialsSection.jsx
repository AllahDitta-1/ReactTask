import SectionTitle from '../common/SectionTitle'

function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-[#061b52] py-14 text-white lg:py-16">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-8 lg:px-10">
        <SectionTitle
          title="What Our Patients Say"
          description="Discover the experiences of those who have trusted us with their care. Real stories, real results, and the impact of compassionate treatment"
          center
          dark
        />

        <div className="mx-auto mt-8 max-w-[920px] rounded-[22px] bg-[#3a6f9d] px-5 py-7 text-center shadow-[0_28px_52px_rgba(2,15,43,0.28)] sm:mt-10 sm:rounded-[26px] sm:px-8 sm:py-10">
          <div className="text-[3.2rem] font-semibold leading-none text-[#9bd43c] sm:text-[4rem]">
            "
          </div>
          <div className="mt-1.5 flex items-center justify-center gap-2.5 text-[#9bd43c]">
            {Array.from({ length: 5 }).map((_, index) => (
              <span key={index} className="text-[1.7rem] leading-none sm:text-[2.1rem]">
                *
              </span>
            ))}
          </div>
          <h3 className="mt-4 text-balance text-[1.15rem] font-semibold tracking-[-0.04em] text-white sm:mt-5 sm:text-[1.35rem]">
            I just joined TopX Fitness a few days ago...
          </h3>
          <p className="mx-auto mt-4 max-w-[820px] text-balance text-[0.9rem] leading-7 text-white/95 sm:mt-5 sm:text-[1rem] sm:leading-[1.8]">
            I was so nervous because i've never been to a gym, But everyone there
            made me feel so welcome. I really appreciate the customer service you
            provide. Thank you for helping me change my life!
          </p>
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
