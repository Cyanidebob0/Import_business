import { Link } from 'react-router-dom'

const HERO_BG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDyrIMhBKv2wIDGSc8UUmIuwFDgeMn1Fr2JAsBDlfdiMNWmcoeXPEjArGnxh4ABcHeQcj5lwTNCEbEhlWmKfwAUACjgnQNkY0nj0AbzZFzFkkHZKRe3nL9ctbGUUTZeYk3jU-147WNhz4nnigMMyUzyuPKchZhBRmR1NSd1OgsnPePGkGdptMxSLHUps8Fa78APgJwiogYmEuMemTVONHYj30ox36vsVtaYiXIbLKK7CiHUdPf3w2h6DK6pTa7xBEzGeqTWu-mnr9I'
const PLANTATION_IMG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-hAnaCW5ZHaUzAFcdx7oMKm8aFBBde3SwxC8MzfNymb0PCmUWgaT4-U2PpxkfRw0yYCc15codvKHXVqgIQWvac8g0oJOA2zhkOT-1fUB20eBWW6UWBj5WR2sBm4l69zO9POvAjf6-mli9JuSZgJzqaxHpmZyq5iYjL_Rpx20JrPzMPAi7qRVkvbKkFlaA1jIBuXDibs4_ahuw-wGSgon2w38PRjH6tkDHxJZ8MhgC4lqF88T1GhV0W8gJFJpAaYNUM-3Omzy-mnY'
const WHOLE_PEPPER_IMG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZOdlKRKH3u7VuPeXMKL6Z8Lk2N8QzXDp1OvJw0lDF6D_gRubb9GKiPvUeinB5g4TnYlwQODKouDa25UQpagUfutmweCr7ol8cWYSJcpMe65_kVz6xum3anL3QpaJqdEDTsNOn7zV4VMDBI0K_9MbPcSZTfVlTCc7dcW6HDhxJtYPVGAJIwDJ4G6mo29Dd3l4a3Nz1oUihh_HJcmVNzJRy1Zpu0CkAgpgvHkDdosjY1GEUf0FsSmsbuNDko7YI0MMk-ZwmX7MJGIY'
const CRACKED_PEPPER_IMG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBsyVo6C-MvTOwhAIE8bURt4kSQDXCMUyLJY1va-3Kly6q2GseSZvNIYeE-rCIufby0k_k7YsD6_QlcSp2d_rKjOB8eKFS-YI_jJoPm80DLA4ckunTf1_w4VjquJV92fM3pxXxuosnM7Shbg7-CPhdntTcMHJCTsUcPYejhQLxOM2_Y2UUS3jOt3LNY_zK22vnOYr9jbAgx0CF3lptdJW1-_5FRQmm0JePP7ImMQnBubGz725nrkLzmWFEHA4ZtI7sDfBiWAh7xsOg'
const POWDER_IMG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5AYXqCpOkcIiQXz7NHWF9obLvRNpfQKpfUxBUkPCQt3GD6zxQxd-FTkDtBwPqTIBfMPSxEKQnPKXT8VtxTVPU7DwJGcXRZ2JdsBDCZNoVlYQGWUhf8e9noOKjYUTx3zjOerNYqd8jJbcxvwALFUWxj_B_t_3FvRl-yCBOXXIkoV6rfzNvBc7y-UbjTE56Z9QXrwIv1V0s0BLQkZN3wmUuQ1-QdrEM07dEJkVydEXvNvLqn7JZ4XoMtWueyda7b7UFgNtLBGFPtZE'

const products = [
    {
        name: 'Malabar Black Gold',
        desc: 'Sun-dried berries from the high-altitude vines of Chikmagalur. A bold, complex flavor profile with citrus notes.',
        image: WHOLE_PEPPER_IMG,
        tag: 'Premium Whole',
        tagStyle: 'bg-primary text-stone-900',
    },
    {
        name: 'Cracked Tellicherry',
        desc: 'Expertly cracked to release immediate aroma. Ideal for artisanal blends and steak rubs, retaining the bite of fresh pepper.',
        image: CRACKED_PEPPER_IMG,
        tag: 'Culinary Grade',
        tagStyle: 'bg-stone-800 text-primary border border-primary/30',
    },
    {
        name: 'Silk Dust Powder',
        desc: 'Uniformly ground for consistent heat distribution. The industry gold standard for premium sauces and savory manufacturing.',
        image: POWDER_IMG,
        tag: 'Fine Mesh',
        tagStyle: 'bg-stone-800 text-primary border border-primary/30',
    },
]

export default function Home() {
    return (
        <>
            {/* Hero Section */}
            <section className="relative w-full">
                <div
                    className="relative flex min-h-[700px] flex-col gap-6 bg-cover bg-center bg-no-repeat items-center justify-center p-8"
                    style={{
                        backgroundImage: `linear-gradient(rgba(26, 18, 14, 0.5) 0%, rgba(26, 18, 14, 0.7) 100%), url("${HERO_BG}")`,
                    }}
                >
                    <div className="flex flex-col gap-6 text-center max-w-[900px]">
                        <span className="text-primary font-[family-name:var(--font-display)] italic text-xl md:text-2xl tracking-widest">
                            Born in the mist-covered hills of Malenadu
                        </span>
                        <h1 className="text-white text-5xl font-[family-name:var(--font-display)] font-medium leading-tight tracking-tight md:text-7xl drop-shadow-xl">
                            The Legacy of the <span className="text-primary italic">Queen of Pepper</span>
                        </h1>
                        <h2 className="text-stone-200 text-lg font-light leading-relaxed md:text-xl max-w-[600px] mx-auto tracking-wide">
                            Bringing the regal heritage of Karnataka&apos;s finest spices to the global table. Authentic, pure, and deeply rooted in tradition.
                        </h2>
                    </div>
                    <div className="flex flex-wrap gap-6 mt-10 justify-center">
                        <Link
                            to="/product"
                            className="flex min-w-[180px] cursor-pointer items-center justify-center rounded-sm h-14 px-8 bg-primary hover:bg-primary-hover text-stone-900 text-base font-bold transition-all transform hover:-translate-y-1 shadow-2xl tracking-widest uppercase"
                        >
                            Discover Heritage
                        </Link>
                        <button className="flex min-w-[180px] cursor-pointer items-center justify-center rounded-sm h-14 px-8 bg-transparent hover:bg-white/10 backdrop-blur-sm text-white border border-white/40 text-base font-bold transition-all tracking-widest uppercase">
                            View Catalog
                        </button>
                    </div>
                </div>
            </section>

            {/* About Section — Where Mist Meets Earth */}
            <section className="w-full bg-stone-100 border-b border-stone-200 py-12">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h3 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl text-text-main">
                            Where Mist Meets Earth
                        </h3>
                        <p className="text-stone-600 leading-relaxed text-lg font-light">
                            Mudra isn&apos;t just a business; it&apos;s a tribute to the soil of Malenadu. Here, amidst the Western Ghats, the &apos;Queen of Pepper&apos;—our treasured black gold—thrives under the canopy of ancient forests. We bridge the gap between these sacred groves and the modern culinary world.
                        </p>
                        <div className="grid grid-cols-3 gap-6 pt-4 border-t border-stone-300">
                            <div className="flex flex-col gap-1">
                                <span className="text-2xl font-[family-name:var(--font-display)] font-bold text-primary">100%</span>
                                <span className="text-xs font-bold text-stone-500 uppercase tracking-widest">Malenadu Origin</span>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-2xl font-[family-name:var(--font-display)] font-bold text-primary">Single</span>
                                <span className="text-xs font-bold text-stone-500 uppercase tracking-widest">Origin Estates</span>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-2xl font-[family-name:var(--font-display)] font-bold text-primary">Ethical</span>
                                <span className="text-xs font-bold text-stone-500 uppercase tracking-widest">Trade Practices</span>
                            </div>
                        </div>
                    </div>
                    <div className="relative h-[400px] w-full rounded-lg overflow-hidden shadow-xl">
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{ backgroundImage: `url("${PLANTATION_IMG}")` }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                            <p className="text-white font-[family-name:var(--font-display)] italic text-xl">
                                &ldquo;The aroma of wet earth and fresh pepper is the perfume of our ancestors.&rdquo;
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Products Section — Treasures of the Ghats */}
            <section className="max-w-7xl mx-auto px-6 py-24 bg-white">
                <div className="flex flex-col items-center gap-4 mb-16 text-center">
                    <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs">The Royal Harvest</span>
                    <h2 className="text-text-main text-4xl md:text-5xl font-[family-name:var(--font-display)] font-medium leading-tight">
                        Treasures of the Ghats
                    </h2>
                    <div className="w-24 h-1 bg-primary mt-2" />
                    <p className="text-stone-600 max-w-2xl mt-4 text-lg font-light">
                        We specialize in the finest Piper Nigrum varieties, cultivated with reverence and processed to preserve their potent essential oils.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {products.map((product) => (
                        <div
                            key={product.name}
                            className="group flex flex-col bg-white shadow-sm hover:shadow-2xl transition-all duration-300 border border-stone-100 rounded-sm"
                        >
                            <div className="h-72 overflow-hidden relative">
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                                <div
                                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                    style={{ backgroundImage: `url("${product.image}")` }}
                                />
                            </div>
                            <div className="p-8 flex flex-col flex-1 text-center relative">
                                <div className={`absolute -top-6 left-1/2 transform -translate-x-1/2 ${product.tagStyle} px-4 py-1 text-xs font-bold uppercase tracking-widest shadow-md`}>
                                    {product.tag}
                                </div>
                                <h3 className="text-2xl font-[family-name:var(--font-display)] text-text-main mb-3">
                                    {product.name}
                                </h3>
                                <p className="text-stone-600 text-sm leading-relaxed mb-6 font-light">{product.desc}</p>
                                <Link
                                    to="/product"
                                    className="text-primary hover:text-primary-hover font-bold text-xs uppercase tracking-widest mt-auto inline-flex items-center justify-center gap-2 group-hover:underline decoration-primary underline-offset-4"
                                >
                                    View Specifications <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Mission Section — Farmer-First. Fair Future. */}
            <section id="sustainability" className="bg-secondary text-stone-100 py-20 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
                    backgroundImage: 'repeating-linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), repeating-linear-gradient(45deg, #000 25%, #221710 25%, #221710 75%, #000 75%, #000)',
                    backgroundPosition: '0 0, 10px 10px',
                    backgroundSize: '20px 20px',
                }} />
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="order-2 lg:order-1">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-px w-12 bg-primary" />
                                <span className="text-primary font-bold uppercase tracking-widest text-sm">Our Core Mission</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-[family-name:var(--font-display)] font-medium leading-tight mb-8">
                                Farmer-First.<br />Fair Future.
                            </h2>
                            <p className="text-stone-300 text-lg leading-relaxed mb-8 font-light">
                                At Mudra, we believe the hands that nurture the spice deserve the gold it yields. Our{' '}
                                <span className="text-primary font-medium">&lsquo;Equal Pay&rsquo;</span> initiative ensures that women
                                laborers in the Malenadu region receive equal compensation for their invaluable expertise in harvesting
                                delicate peppercorns.
                            </p>
                            <div className="flex flex-col gap-6">
                                <div className="flex gap-4">
                                    <span className="shrink-0 flex items-center justify-center size-12 rounded-full bg-primary/20 text-primary border border-primary/30">
                                        <span className="material-symbols-outlined">diversity_1</span>
                                    </span>
                                    <div>
                                        <h4 className="text-xl font-[family-name:var(--font-display)] text-white mb-2">Community Empowerment</h4>
                                        <p className="text-stone-400 text-sm">
                                            Investing 5% of profits back into healthcare and education for farming communities.
                                        </p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <span className="shrink-0 flex items-center justify-center size-12 rounded-full bg-primary/20 text-primary border border-primary/30">
                                        <span className="material-symbols-outlined">balance</span>
                                    </span>
                                    <div>
                                        <h4 className="text-xl font-[family-name:var(--font-display)] text-white mb-2">Transparent Pricing</h4>
                                        <p className="text-stone-400 text-sm">
                                            Eliminating middlemen to provide direct, fair market rates to our grower partners.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="order-1 lg:order-2 relative">
                            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl" />
                            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
                            <div className="relative rounded-lg overflow-hidden border-2 border-stone-700 shadow-2xl">
                                <div
                                    className="aspect-[4/3] bg-cover bg-center grayscale hover:grayscale-0 transition-all duration-700"
                                    style={{ backgroundImage: `url("${PLANTATION_IMG}")` }}
                                />
                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6">
                                    <p className="text-white text-sm font-medium">
                                        &ldquo;Every grain carries the story of the hands that picked it.&rdquo;
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
