export default async function Contacts() {
  return (
    <main className="article">
        <h1 className="text-main-heading">
          Contacts
        </h1>

        <div className="mt-10 grid gap-x-16 gap-y-14 md:grid-cols-2">
          <div>
            <h2 className="text-sub-heading border-b-2 border-line pb-3">Stay in Touch</h2>

            <h3 className="mt-6 text-sub-heading">
              European Wood Floors
            </h3>
            <p className="text-paragraph">
              By appointment only
            </p>

            <address className="mt-6 text-sub-heading not-italic">
              266 NE 70th Street
              <br />
              Miami, FL 33138
            </address>

            <p className="mt-6 text-paragraph no-underline">
              <span className="mr-2 text-sub-heading">P:</span>
              <a href="tel:+13052038833">305-203-8833</a>
            </p>
            <p className="text-paragraph">
              <span className="mr-2 text-sub-heading">F:</span>
                786-409-5360
            </p>
            <p className="text-paragraph no-underline">
              <span className="mr-2 font-semibold">E:</span>
              <a href="mailto:marc@casalegnousa.com">marc@casalegnousa.com</a>
            </p>

            <p className="mt-6 text-sub-heading">
              FL / Miami Distributor
            </p>

            <div className="mt-4 aspect-2/1 w-full bg-neutral-100">
              <iframe
                title="Map to European Wood Floors, 266 NE 70th Street, Miami"
                src="https://www.google.com/maps?q=266%20NE%2070th%20Street%2C%20Miami%2C%20FL%2033138&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </div>

          <div>
            <h2 className="text-sub-heading border-b-2 border-line pb-3">Contact Form</h2>
            <div className="mt-6 space-y-6">
              <div>
                <label htmlFor="name" className="text-sub-heading normal-case">Name</label>
                <input id="name" type="text" placeholder="Enter text here" className="mt-2 w-full border-b text-neutral-950 placeholder:text-neutral-400 text-paragraph" />
              </div>
              <div>
                <label htmlFor="email" className="text-sub-heading normal-case">Email *</label>
                <input id="email" type="email" placeholder="Enter email address" className="mt-2 w-full border-b text-neutral-950 placeholder:text-neutral-400 text-paragraph" />
              </div>
              <div>
                <label htmlFor="subject" className="text-sub-heading normal-case">Subject *</label>
                <input id="subject" type="text" placeholder="Enter text here" className="mt-2 w-full border-b text-neutral-950 placeholder:text-neutral-400 text-paragraph" />
              </div>
              <div>
                <label htmlFor="message" className="text-sub-heading normal-case">Message *</label>
                <textarea id="message" rows={4} placeholder="Enter your comment here" className="mt-2 w-full border-b text-neutral-950 placeholder:text-neutral-400 text-paragraph"/>
              </div>
              <button
                type="button"
                className="mt-4 text-paragraph text-white uppercase block bg-neutral-900 px-8 py-4 mx-auto"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
    </main >
  );
}