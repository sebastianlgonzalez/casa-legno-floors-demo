export default async function Contacts() {
  return (
    <main>
      <div className="mx-auto max-w-[900px] py-14 md:py-20">
        <h1 className="font-oswald text-5xl font-light uppercase leading-none tracking-[0.02em] md:text-6xl">
          Contacts
        </h1>

        <div className="mt-12 grid gap-x-16 gap-y-14 md:grid-cols-2">
          <div className="min-w-0">
            <h2 className="border-b border-line pb-3 font-oswald text-3xl font-light uppercase leading-none tracking-[0.02em]">Stay in Touch</h2>

            <h3 className="mt-8 font-oswald text-2xl font-normal uppercase leading-none tracking-[0.02em]">
              European Wood Floors
            </h3>
            <p className="mt-2 inline-block bg-neutral-200 px-2 py-1 text-xs uppercase tracking-widest text-neutral-600">
              By appointment only
            </p>

            <address className="mt-6 text-xl not-italic leading-9 text-neutral-950">
              266 NE 70th Street
              <br />
              Miami, FL 33138
            </address>

            <div className="mt-4 text-xl leading-9 text-neutral-950">
              <p>
                <span className="mr-2 font-semibold">P:</span>
                <a href="tel:+13052038833" className="text-inherit no-underline">305-203-8833</a>
              </p>
              <p>
                <span className="mr-2 font-semibold">F:</span>
                786-409-5360
              </p>
              <p>
                <span className="mr-2 font-semibold">E:</span>
                <a href="mailto:marc@casalegnousa.com" className="text-inherit no-underline">marc@casalegnousa.com</a>
              </p>
            </div>

            <p className="mt-8 inline-block border border-neutral-300 px-5 py-3 text-sm uppercase tracking-widest text-neutral-950">
              FL / Miami Distributor
            </p>

            <div className="mt-8 aspect-2/1 w-full bg-neutral-100">
              <iframe
                title="Map to European Wood Floors, 266 NE 70th Street, Miami"
                src="https://www.google.com/maps?q=266%20NE%2070th%20Street%2C%20Miami%2C%20FL%2033138&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </div>

          <div className="min-w-0">
            <h2 className="border-b border-line pb-3 font-oswald text-3xl font-light uppercase leading-none tracking-[0.02em]">Contact Form</h2>
            <div className="mt-8 space-y-8">
              <div>
                <label htmlFor="name" className="block text-xs uppercase tracking-[0.12em] text-neutral-500">Name</label>
                <input id="name" type="text" placeholder="Enter text here" className="mt-2 w-full border-0 border-b border-neutral-300 bg-transparent pb-3 text-xl leading-9 text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-900 focus:shadow-[0_1px_0_0_#171717] focus:outline-none" />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs uppercase tracking-[0.12em] text-neutral-500">Email *</label>
                <input id="email" type="email" placeholder="Enter email address" className="mt-2 w-full border-0 border-b border-neutral-300 bg-transparent pb-3 text-xl leading-9 text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-900 focus:shadow-[0_1px_0_0_#171717] focus:outline-none" />
              </div>
              <div>
                <label htmlFor="subject" className="block text-xs uppercase tracking-[0.12em] text-neutral-500">Subject *</label>
                <input id="subject" type="text" placeholder="Enter text here" className="mt-2 w-full border-0 border-b border-neutral-300 bg-transparent pb-3 text-xl leading-9 text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-900 focus:shadow-[0_1px_0_0_#171717] focus:outline-none" />
              </div>
              <div>
                <label htmlFor="message" className="block text-xs uppercase tracking-[0.12em] text-neutral-500">Message *</label>
                <textarea id="message" rows={4} placeholder="Enter your comment here" className="mt-2 w-full border-0 border-b border-neutral-300 bg-transparent pb-3 text-xl leading-9 text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-900 focus:shadow-[0_1px_0_0_#171717] focus:outline-none resize-none"/>
              </div>
              <button
                type="button"
                className="bg-neutral-900 px-8 py-4 text-[15px] uppercase tracking-widest text-white transition-colors hover:bg-neutral-700"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      </div >
    </main >
  );
}