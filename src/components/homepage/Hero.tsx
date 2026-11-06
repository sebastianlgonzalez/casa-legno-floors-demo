export default function Hero() {
    return (
        <section className="relative grid [grid-template-areas:'a_a_b_b_c_c''a_a_e_f_d_d'] grid-cols-6 grid-rows-2 h-[500px] w-full [&>img]:w-full [&>img]:h-full [&>img]:object-cover [&>img]:min-h-0 [&>img]:rounded-sm [&>img]:border [&>img]:border-white">
            <img src="/a.jpg" alt="" className="[grid-area:a]" />
            <img src="/b.jpg" alt="" className="[grid-area:b]" />
            <img src="/c.jpg" alt="" className="[grid-area:c]" />
            <img src="/d.jpg" alt="" className="[grid-area:d]" />
            <img src="/e.jpg" alt="" className="[grid-area:e]" />
            <img src="/f.jpg" alt="" className="[grid-area:f]" />

            <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-black/45 via-transparent to-black/45" />

            <div className="absolute inset-y-0 left-0 z-10 flex flex-col justify-center px-6 text-white lg:pl-[6%]">
                <h1 className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                    Factory Made
                    <br />
                    Custom Finishes.
                    <br />
                    Headquarters in Miami.
                </h1>
            </div>
        </section>
    );
}