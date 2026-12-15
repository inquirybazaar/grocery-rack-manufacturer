export default function LayoutPlanning() {
    return (
        <section id="layout-planning" className="w-full bg-[#F3F5F7] py-10 sm:py-14">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">

                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#102A43] sm:text-4xl lg:text-[46px]">
                        Smart Grocery Store Layout Planning for{" "}
                        <span className="text-[#F58220]">Better Space Utilisation</span>
                    </h2>

                    <div className="space-y-4 border-l-4 border-[#F58220] pl-5 text-sm leading-7 text-[#475569] sm:pl-8 sm:text-base lg:text-[17px]">
                        <p>
                            A well-organised grocery store depends on how different shelving
                            units work together. Purchasing good-quality racks is only one part
                            of the process; their placement also matters.
                        </p>
                        <p>
                            A practical layout generally includes perimeter shelving for wall
                            displays, central racks for major product categories, dedicated
                            sections for selected merchandise and an accessible billing area.
                        </p>
                        <p>
                            For smaller shops, wall-side shelving and compact display units can
                            help preserve customer movement space.
                        </p>
                        {/* <p>
                            For supermarkets, double-sided gondola racks can be used to
                            establish separate aisles. End displays and specialised stands can
                            be considered for products that require additional visibility.
                        </p> */}
                        {/* <p>
                            Retailers should also consider stock replenishment access, cleaning
                            requirements, entry and exit routes and the convenience of
                            employees who manage inventory.
                        </p>
                        <p>
                            The aim should be to create a layout in which merchandise is
                            organised, displayed clearly and accessible to customers without
                            making the store feel overcrowded.
                        </p> */}
                    </div>
                </div>
            </div>
        </section>
    );
}
