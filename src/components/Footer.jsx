import { Link } from 'react-router-dom'

export default function Footer() {
    return (
        <footer className="bg-background-dark text-stone-400 py-16 px-6 border-t border-stone-800">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-stone-800 pb-12">
                {/* Brand */}
                <div className="col-span-1 md:col-span-1">
                    <Link to="/" className="flex items-center gap-2 text-white mb-6">
                        <span className="material-symbols-outlined text-3xl text-primary">spa</span>
                        <span className="text-2xl font-[family-name:var(--font-display)] font-bold">MUDRA</span>
                    </Link>
                    <p className="text-sm leading-relaxed mb-6 font-light">
                        Purveyors of the finest spices from the heart of Karnataka. Committed to heritage, sustainability, and ethical trade since 1994.
                    </p>
                    <div className="flex gap-4">
                        <a
                            className="size-10 rounded-sm border border-stone-700 flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
                            href="#"
                        >
                            <span className="material-symbols-outlined text-sm">public</span>
                        </a>
                        <a
                            className="size-10 rounded-sm border border-stone-700 flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
                            href="#"
                        >
                            <span className="material-symbols-outlined text-sm">mail</span>
                        </a>
                    </div>
                </div>

                {/* Our Spices */}
                <div>
                    <h4 className="text-white font-bold mb-6 font-[family-name:var(--font-display)] uppercase tracking-widest text-sm">
                        Our Spices
                    </h4>
                    <ul className="flex flex-col gap-3 text-sm font-light">
                        <li><Link className="hover:text-primary transition-colors" to="/product">Malabar Black Pepper</Link></li>
                        <li><a className="hover:text-primary transition-colors" href="#">Tellicherry Garbled</a></li>
                        <li><a className="hover:text-primary transition-colors" href="#">Coorg Green Pepper</a></li>
                        <li><a className="hover:text-primary transition-colors" href="#">White Pepper</a></li>
                        <li><a className="hover:text-primary transition-colors" href="#">Cardamom</a></li>
                    </ul>
                </div>

                {/* Mudra World */}
                <div>
                    <h4 className="text-white font-bold mb-6 font-[family-name:var(--font-display)] uppercase tracking-widest text-sm">
                        Mudra World
                    </h4>
                    <ul className="flex flex-col gap-3 text-sm font-light">
                        <li><a className="hover:text-primary transition-colors" href="#">The Malenadu Story</a></li>
                        <li><a className="hover:text-primary transition-colors" href="#">Our Farmers</a></li>
                        <li><a className="hover:text-primary transition-colors" href="#">Sustainability Reports</a></li>
                        <li><a className="hover:text-primary transition-colors" href="#">Quality Labs</a></li>
                        <li><a className="hover:text-primary transition-colors" href="#">Export Inquiry</a></li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h4 className="text-white font-bold mb-6 font-[family-name:var(--font-display)] uppercase tracking-widest text-sm">
                        Contact Us
                    </h4>
                    <ul className="flex flex-col gap-4 text-sm font-light">
                        <li className="flex items-start gap-3">
                            <span className="material-symbols-outlined text-primary mt-0.5 text-base">location_on</span>
                            <span>Mudra Exports, Hilltop Estate,<br />Chikmagalur, Karnataka 577101</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-primary text-base">call</span>
                            <span>+91 98765 43210</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-primary text-base">email</span>
                            <span>namaste@mudraspices.com</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light text-stone-500">
                <p>© 2024 Mudra Spices. All rights reserved.</p>
                <div className="flex gap-6">
                    <a className="hover:text-white transition-colors" href="#">Privacy Policy</a>
                    <a className="hover:text-white transition-colors" href="#">Terms of Service</a>
                </div>
            </div>
        </footer>
    )
}
