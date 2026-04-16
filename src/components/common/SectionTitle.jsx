function SectionTitle({ title, description, center = false, dark = false }) {
  return (
    <div className={center ? 'mx-auto max-w-[52rem] text-center' : 'max-w-[44rem]'}>
      <h2
        className={`text-balance font-semibold tracking-[-0.055em] ${dark ? 'text-white' : 'text-[#061b52]'} text-[1.75rem] leading-[1.04] sm:text-[2.2rem] lg:text-[3.1rem]`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-3 text-pretty text-[0.92rem] leading-7 ${dark ? 'text-white/85' : 'text-[#a7afc4]'} sm:mt-4 sm:text-[0.97rem] sm:leading-[1.8]`}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}

export default SectionTitle
