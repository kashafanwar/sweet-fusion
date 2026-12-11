import ContactForm from "../components/ContactForm";

const Contact = () => {
  return (
    <div className="min-h-screen bg-[#FFF4E5] pt-24 pb-20">
      <div className="bg-[#2B160F] py-16 text-[#FFF4E5]">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-14">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#B87945]">
            Get in Touch
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Contact Sweet Fusion
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#EAD8C3]/85 sm:text-base">
            Have a custom celebration order or event inquiry? Reach our bakers and kitchen
            concierge anytime during business hours.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-6 pt-14 sm:px-8 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#EAD8C3] bg-white p-6 shadow-xs">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B87945]">
                Kitchen Location
              </p>
              <h2 className="mt-2 text-lg font-bold text-[#2B160F]">
                Sweet Fusion Bakery House
              </h2>
              <p className="mt-1 text-sm text-[#5A3022]">
                Main Bakery Avenue, Samundri, Pakistan
              </p>
            </div>

            <div className="rounded-2xl border border-[#EAD8C3] bg-white p-6 shadow-xs">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B87945]">
                Business Hours
              </p>
              <div className="mt-2 space-y-1 text-sm text-[#5A3022]">
                <p>Monday – Friday: 9:00 AM – 11:00 PM</p>
                <p>Saturday – Sunday: 10:00 AM – 11:30 PM</p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#EAD8C3] bg-white p-6 shadow-xs">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B87945]">
                Phone & Email
              </p>
              <div className="mt-2 space-y-1 text-sm font-semibold text-[#2B160F]">
                <p>+92 300 555 0194</p>
                <p>orders@sweetfusion.pk</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
