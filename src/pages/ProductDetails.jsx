import { Link } from 'react-router-dom'

const MAIN_IMG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDM_xJfG1xXjm-OYWoYlSFDoAAw77io0Z8-GM-QabIgiLIjceqB_fMKI053HhGwiwB8IhGKHIO53tOJ5xMsM7wJDklvGCCwgR2eDhPCS_UC5NVzWHsOhRy-tn4j0cNzpn2mPimDO1UnRAa9CzazlAba3UPlZaq75Zog0VqMBK014ChfjcV5JZX-l63K2Kkw-qgtFJBdI5Rylln68SP8tTiX9O9T1lDYi92etyaqYrQ9M8Eq8yz95ZLmynr7X8MdrlaV0w2J56zWmFE'
const THUMB1 = 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7Ih2dizz4-B_iSIXMMIP5-R0rF1qFVW7r4UvIeqisXW7aX64fLKBJovz1AnMI1aR9HmoPl67uMb5ZykM7GalZFbuRSO83j1NojWo6zC0l6DsAZXkUzRSp3TZQe2qBw_XEAxDKoUwNjeo58LX4meGbHrp9yQKMupO4I2tSHe44ubHeCZuw_i73SZrioKV4filok0ZoDQsfm8ALu-Kb-hf0att68oRPbNwjpe-zyz7kgdtg6PvzyVvTTsKiAd5kes2kuxxOcYdUcyI'
const THUMB2 = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAR-gcoNQDnYty-IS5F-X_t9ANCCJ8Q69IcA24Ur1f3AB27lx-dws6sG5kc3DR3q2oTiis7n2kW4MzkavQyY4RhZ_gdo4NtKD_LngtY8v58SdHfFtryMFb3yPpEYGAOeSKh4m8llssZOVqJmjHD_dmN_8eiPmqLBfWYmMVijMrDHkuQRJA2qDF30UAvM5jEkCONLWL2D9CssMJAR4KuScjJiMb2uOpaiiv1-JTOtz-n6LTAQVGbPTiURi1Xd_WkCipr_zQTO7ul0r4'
const THUMB3 = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCu-22Sl7l6CdR3mu0Glw9SvXNcgsDnASqMi4FNLddTYb5964rjFhWIAP2EM0Uq0f2ltMHC1BlyZJBMutkZtNxoSvU9zXVNd3dVVEpUV5Us1ERrk7L8EYQKiqPSGYp2OiYqpvFcuXcqBhCxl_IjpFkWXzhUUPwms2c8ECaEiKxtbOkP_yxufRT8cnPrP4bAWlY3RtUr7bv6aBHBKpV5_nLE8Yp9jhBDOi7CEVu_hzSVNG1xZ8csvk7ZkwbvQ7qE-nHWkL6ttkbFZvs'

const specRows = [
    { param: 'Piperine', spec: '> 5.5%', method: 'HPLC', highlight: true },
    { param: 'Volatile Oil', spec: '> 2.5%', method: 'ASTA 5.0', highlight: false },
    { param: 'Moisture', spec: '< 11.0%', method: 'ISO 939', highlight: false },
    { param: 'Total Ash', spec: '< 6.0%', method: 'ISO 928', highlight: false },
    { param: 'Salmonella', spec: 'Absent / 25g', method: 'ISO 6579', highlight: false },
]

const processSteps = [
    { icon: 'forest', title: 'Harvest', desc: 'Hand-picked in Malenadu rainforests' },
    { icon: 'water_drop', title: 'Purification', desc: 'Washing & sun-drying' },
    { icon: 'science', title: 'Testing', desc: 'Lab tested for MRL & Microbes' },
    { icon: 'inventory_2', title: 'Packing', desc: 'Vacuum packed for export' },
]

const traceCards = [
    {
        icon: 'policy',
        iconBg: 'bg-blue-100 text-blue-600',
        title: 'EU MRL Compliance',
        desc: 'Every batch undergoes stringent testing for Maximum Residue Limits (MRL) to meet European Union standards. We ensure zero pesticide residue for the safest consumption.',
    },
    {
        icon: 'precision_manufacturing',
        iconBg: 'bg-orange-100 text-orange-600',
        title: 'Grading Precision',
        desc: 'A dual-layer process combining mechanical garbling for size uniformity with expert hand-grading to remove extraneous matter, ensuring 99.9% purity.',
    },
    {
        icon: 'diversity_1',
        iconBg: 'bg-green-100 text-green-600',
        title: 'Social Impact',
        desc: 'We empower the local community by strictly adhering to a fair wage policy for women in our farming community. Your purchase directly supports sustainable livelihoods in Malenadu.',
    },
]

export default function ProductDetails() {
    return (
        <>
            {/* Breadcrumbs */}
            <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-2 text-sm text-text-muted">
                    <Link className="hover:text-primary" to="/">Home</Link>
                    <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                    <a className="hover:text-primary" href="#">Spices</a>
                    <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                    <span className="font-medium text-primary">Malenadu Black Pepper</span>
                </div>
            </div>

            {/* Product Hero Section */}
            <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    {/* Left: Gallery */}
                    <div className="flex flex-col gap-4">
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-gray-100 shadow-md group">
                            <img
                                alt="Close up of black peppercorns texture"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                src={MAIN_IMG}
                            />
                            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-accent-green uppercase tracking-wider shadow-sm flex items-center gap-1">
                                <span className="material-symbols-outlined text-sm">eco</span> Rainforest Grown
                            </div>
                        </div>
                        <div className="grid grid-cols-4 gap-4">
                            <button className="aspect-square overflow-hidden rounded-lg border-2 border-primary ring-2 ring-primary/20">
                                <img alt="Black peppercorns" className="h-full w-full object-cover" src={THUMB1} />
                            </button>
                            <button className="aspect-square overflow-hidden rounded-lg border border-border-light hover:border-primary transition-colors">
                                <img alt="Spices in wooden spoon" className="h-full w-full object-cover" src={THUMB2} />
                            </button>
                            <button className="aspect-square overflow-hidden rounded-lg border border-border-light hover:border-primary transition-colors">
                                <img alt="Pepper plant farm" className="h-full w-full object-cover" src={THUMB3} />
                            </button>
                            <button className="aspect-square flex items-center justify-center rounded-lg bg-primary-light text-primary hover:bg-primary/20 transition-colors">
                                <span className="material-symbols-outlined text-3xl">play_circle</span>
                            </button>
                        </div>
                    </div>

                    {/* Right: Details */}
                    <div className="flex flex-col gap-8">
                        <div>
                            <div className="mb-3 flex items-center gap-2 flex-wrap">
                                <span className="inline-flex items-center rounded-md bg-orange-50 px-2 py-1 text-xs font-medium text-orange-700 ring-1 ring-inset ring-orange-600/20">
                                    Grade: TGSEB
                                </span>
                                <span className="inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                                    EU MRL Compliant
                                </span>
                                <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
                                    Double Graded
                                </span>
                            </div>
                            <h1 className="text-4xl font-extrabold tracking-tight text-text-main sm:text-5xl mb-4">
                                Malenadu Estate Black Pepper
                            </h1>
                            <p className="text-lg text-text-muted leading-relaxed">
                                Sourced from the biodiversity-rich rainforests of Malenadu, Karnataka. Our pepper is shade-grown, hand-harvested, and processed with a rigorous hand-and-machine grading system to ensure export-grade purity.
                            </p>
                        </div>

                        {/* Key Metrics */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-y border-border-light">
                            <div className="flex flex-col gap-1">
                                <span className="text-sm text-text-muted">Bulk Density</span>
                                <span className="text-xl font-bold text-text-main">580 g/l</span>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-sm text-text-muted">Moisture</span>
                                <span className="text-xl font-bold text-text-main">&lt; 11%</span>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-sm text-text-muted">Origin</span>
                                <span className="text-xl font-bold text-text-main">Karnataka</span>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-sm text-text-muted">Harvest</span>
                                <span className="text-xl font-bold text-text-main">Jan 2024</span>
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="flex flex-col gap-4">
                            <div className="flex flex-wrap gap-4">
                                <button className="flex-1 bg-primary hover:bg-primary-hover text-white text-lg font-bold h-14 px-8 rounded-lg shadow-xl shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2">
                                    <span className="material-symbols-outlined">request_quote</span>
                                    Get Export Quote
                                </button>
                                <button className="flex-none bg-surface-light border-2 border-border-light hover:border-primary text-text-main font-semibold h-14 px-6 rounded-lg transition-colors flex items-center justify-center">
                                    <span className="material-symbols-outlined">download</span>
                                </button>
                            </div>
                            <p className="text-xs text-text-muted text-center flex items-center justify-center gap-1">
                                <span className="material-symbols-outlined text-sm">verified_user</span>
                                MOQ: 500kg (Vacuum Packed / Jute Bags)
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Traceability & Ethics */}
            <section className="bg-primary-light/30 py-16 border-y border-border-light">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-primary font-semibold text-sm tracking-wider uppercase">
                            Purity &amp; Responsibility
                        </span>
                        <h2 className="mt-2 text-3xl font-bold text-text-main">Traceability &amp; Ethics</h2>
                        <p className="mt-4 max-w-2xl mx-auto text-text-muted">
                            We bridge the gap between Malenadu&apos;s traditional farming and global safety standards through rigorous testing and ethical partnerships.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {traceCards.map((card) => (
                            <div
                                key={card.title}
                                className="bg-surface-light p-8 rounded-xl shadow-sm border border-border-light hover:border-primary/50 transition-colors"
                            >
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-6 ${card.iconBg}`}>
                                    <span className="material-symbols-outlined text-2xl">{card.icon}</span>
                                </div>
                                <h3 className="text-xl font-bold text-text-main mb-3">{card.title}</h3>
                                <p className="text-text-muted text-sm leading-relaxed">{card.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Lab Analysis */}
            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row gap-12">
                    <div className="md:w-1/3">
                        <h2 className="text-3xl font-bold text-text-main mb-4">Lab Analysis</h2>
                        <p className="text-text-muted mb-6">
                            Our laboratory tests cover physical, chemical, and microbiological parameters. We guarantee freshness and compliance.
                        </p>
                        <ul className="space-y-4">
                            {[
                                'Microbial testing for Salmonella & E.Coli',
                                'Moisture control < 11%',
                                'Aflatoxin B1, B2, G1, G2 tested',
                            ].map((item) => (
                                <li key={item} className="flex items-start gap-3">
                                    <div className="mt-1 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-primary/10 text-primary">
                                        <span className="material-symbols-outlined text-sm">check</span>
                                    </div>
                                    <span className="text-sm text-text-main">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="md:w-2/3">
                        <div className="overflow-hidden rounded-xl border border-border-light bg-surface-light shadow-sm">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-gray-50 text-text-main">
                                    <tr>
                                        <th className="px-6 py-4 font-semibold" scope="col">Parameter</th>
                                        <th className="px-6 py-4 font-semibold" scope="col">Specification</th>
                                        <th className="px-6 py-4 font-semibold text-right" scope="col">Test Method</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border-light">
                                    {specRows.map((row) => (
                                        <tr key={row.param} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-text-main">{row.param}</td>
                                            <td className={`px-6 py-4 ${row.highlight ? 'text-primary font-bold' : 'text-text-muted'}`}>
                                                {row.spec}
                                            </td>
                                            <td className="px-6 py-4 text-right text-text-muted">{row.method}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>

            {/* Supply Chain */}
            <section className="bg-white py-16 border-t border-border-light">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-12 flex flex-col items-center text-center">
                        <span className="text-primary font-semibold text-sm tracking-wider uppercase">Supply Chain</span>
                        <h2 className="mt-2 text-3xl font-bold text-text-main">Rainforest to Retail Ready</h2>
                        <p className="mt-4 max-w-2xl text-text-muted">
                            From the shade-grown plantations of Karnataka to secure export packaging, we control every step.
                        </p>
                    </div>
                    <div className="relative">
                        {/* Connector Line */}
                        <div className="absolute left-0 top-1/2 hidden h-0.5 w-full -translate-y-1/2 bg-gray-200 md:block lg:left-16 lg:w-[calc(100%-8rem)]" />
                        <div className="grid grid-cols-1 gap-8 md:grid-cols-4 relative z-10">
                            {processSteps.map((step) => (
                                <div key={step.title} className="group flex flex-col items-center text-center">
                                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white border-2 border-border-light shadow-sm group-hover:border-primary group-hover:text-primary transition-colors">
                                        <span className="material-symbols-outlined text-3xl">{step.icon}</span>
                                    </div>
                                    <h3 className="text-lg font-bold text-text-main">{step.title}</h3>
                                    <p className="mt-2 text-sm text-text-muted">{step.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
