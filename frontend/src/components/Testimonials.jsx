import { reviews } from "../data/reviews";

const Testimonials = () => {
  return (
    <section className="relative overflow-hidden bg-[#2B160F] py-24 text-[#FFF4E5] sm:py-32">
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full border border-[#B87945]/10" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full border border-[#B87945]/10" />

      <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-14">
        <div className="mb-16 grid gap-8 md:grid-cols-2 md:items-end">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#C18A5A]">
              Words From Our Guests
            </p>

            <h2 className="mt-5 max-w-xl font-serif-display text-4xl italic leading-tight sm:text-6xl">
              A Little Love
              <br />
              In Every Bite.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#EAD8C3]/70 md:justify-self-end">
            Every creation is made to bring people together. Here's what our
            customers have shared about their Sweet Fusion experience.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="flex min-h-[280px] flex-col justify-between border border-[#B87945]/20 bg-[#351E15] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#B87945]/60"
            >
              <div>
                <div className="text-sm tracking-[0.2em] text-[#D7A16B]">
                  {"★".repeat(Math.round(review.rating))}
                </div>

                <p className="mt-7 font-serif-display text-xl italic leading-8 text-[#FFF4E5]">
                  “{review.quote}”
                </p>
              </div>

              <div className="mt-8 border-t border-[#B87945]/20 pt-5">
                <p className="text-sm font-bold text-[#FFF4E5]">
                  {review.name}
                </p>

                <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-[#C18A5A]">
                  {review.city} · {review.item}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;