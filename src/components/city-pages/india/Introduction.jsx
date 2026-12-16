
export default function Introduction() {
    return (
        <section
            id="introduction"
            aria-labelledby="introduction-heading"
            className="relative w-full overflow-hidden bg-white py-14 sm:py-20 lg:py-24"
        >
            {/* Decoration */}
            <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-[#F58220]/10 blur-3xl" />

            <div className="relative mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12">
                {/* LEFT - IMAGE */}
                <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
                    {/* Offset frame */}
                    <div className="absolute -bottom-4 -left-4 h-full w-full rounded-3xl border-2 border-[#F58220]/60" />

                    <div className="group relative overflow-hidden rounded-3xl bg-[#E2E7ED] shadow-xl">
                        <img
                            src="/categories/11.webp"
                            alt="Blue double-sided grocery rack displaying packaged food, grains, spices and household products"
                            loading="lazy"
                            className="aspect-square w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
                        />
                    </div>
                </div>

                {/* RIGHT - CONTENT */}
                <div>
                  

                    <h2
                        id="introduction-heading"
                        className="mt-4 text-3xl font-bold tracking-tight text-[#102A43] sm:text-4xl lg:text-5xl"
                    >
                        Racks for Every Store
                    </h2>

                    <div className="mt-5 max-w-[62ch] space-y-4 text-base leading-7 text-[#475569] lg:text-[17px] lg:leading-8">
                        <p>
                         Whether you are setting up a new kirana shop, renovating an existing grocery store or expanding a supermarket, choosing the right shelving system plays an important role in your store's functionality. Well-designed grocery racks help retailers organise different product categories, improve product visibility, manage available space and create a convenient shopping experience.
                        </p>
                        <p>
                            With over 15 years of experience,{" "}
                            <strong className="font-semibold text-[#102A43]">Arya Insulation Pvt. Ltd.</strong>{" "}
                            offers practical retail shelving solutions for different store formats. Our product range includes grocery wall racks, single-sided and double-sided gondola racks, heavy-duty shelving, fruit and vegetable displays and customised retail fixtures.
                        </p>
                    </div>

                    {/* Product range */}
                    {/* <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                        {products.map((product) => (
                            <li key={product} className="flex items-center gap-3 text-[15px] font-medium text-[#102A43]">
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F58220]/15 text-[#B45309]">
                                    <Check size={14} strokeWidth={3} aria-hidden="true" />
                                </span>
                                {product}
                            </li>
                        ))}
                    </ul> */}

                    {/* Stats */}
                    {/* <dl className="mt-8 grid grid-cols-2 divide-x divide-white/15 rounded-2xl bg-[#102A43] py-5">
                        {stats.map(({ icon: Icon, value, label }) => (
                            <div key={label} className="flex flex-col items-center gap-3 px-3 text-center sm:flex-row sm:px-6 sm:text-left">
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#F58220]">
                                    <Icon size={22} aria-hidden="true" />
                                </span>
                                <div className="flex flex-col-reverse">
                                    <dt className="mt-1 text-xs font-medium text-white/75">{label}</dt>
                                    <dd className="text-2xl font-extrabold leading-none text-white">{value}</dd>
                                </div>
                            </div>
                        ))}
                    </dl> */}


                </div>
            </div>
        </section>
    );
}