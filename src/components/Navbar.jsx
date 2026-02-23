import { Link } from 'react-router-dom'

export default function Navbar() {
    return (
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-stone-200 px-6 md:px-10 py-5 bg-background-light sticky top-0 z-50">
            <Link to="/" className="flex items-center gap-3">
                <div className="size-8 text-primary">
                    <span className="material-symbols-outlined text-4xl">spa</span>
                </div>
                <h2 className="text-text-main text-2xl font-bold font-[family-name:var(--font-display)] leading-tight tracking-wide">
                    MUDRA
                </h2>
            </Link>
            <div className="flex flex-1 justify-end gap-8 items-center">
                <nav className="hidden md:flex items-center gap-9">
                    <Link
                        to="/"
                        className="text-stone-700 hover:text-primary text-sm font-medium leading-normal transition-colors uppercase tracking-widest"
                    >
                        Our Story
                    </Link>
                    <Link
                        to="/product"
                        className="text-stone-700 hover:text-primary text-sm font-medium leading-normal transition-colors uppercase tracking-widest"
                    >
                        Our Spices
                    </Link>
                    <a
                        href="#sustainability"
                        className="text-stone-700 hover:text-primary text-sm font-medium leading-normal transition-colors uppercase tracking-widest"
                    >
                        Sustainability
                    </a>
                </nav>
                <Link
                    to="/product"
                    className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-sm h-10 px-6 bg-primary hover:bg-primary-hover transition-colors text-white text-sm font-bold leading-normal tracking-wider uppercase"
                >
                    <span className="truncate">Inquiry</span>
                </Link>
            </div>
        </header>
    )
}
