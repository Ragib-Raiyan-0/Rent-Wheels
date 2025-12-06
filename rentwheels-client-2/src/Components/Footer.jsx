import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="bg-base-200 text-base-content border-t border-base-300 mt-auto">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Logo and Description */}
                    <div>
                        <div className="flex items-center space-x-2 mb-4">
                            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-xl">RW</span>
                            </div>
                            <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                                RentWheels
                            </span>
                        </div>
                        <p className="opacity-70">
                            Your trusted partner for car rentals. Find the perfect vehicle for your journey with ease and confidence.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-4">Quick Links</h4>
                        <ul className="space-y-3">
                            <li>
                                <Link
                                    to="/"
                                    className="opacity-70 hover:opacity-100 hover:text-primary transition flex items-center space-x-2 group"
                                >
                                    <span className="w-2 h-2 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition"></span>
                                    <span>Home</span>
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/browse-cars"
                                    className="opacity-70 hover:opacity-100 hover:text-primary transition flex items-center space-x-2 group"
                                >
                                    <span className="w-2 h-2 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition"></span>
                                    <span>Browse Cars</span>
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/add-car"
                                    className="opacity-70 hover:opacity-100 hover:text-primary transition flex items-center space-x-2 group"
                                >
                                    <span className="w-2 h-2 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition"></span>
                                    <span>Add Your Car</span>
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/my-bookings"
                                    className="opacity-70 hover:opacity-100 hover:text-primary transition flex items-center space-x-2 group"
                                >
                                    <span className="w-2 h-2 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition"></span>
                                    <span>My Bookings</span>
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-bold mb-4">Contact Us</h4>
                        <ul className="space-y-3 opacity-70">
                            <li className="flex items-center space-x-3">
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                    <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                    </svg>
                                </div>
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                    <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                    </svg>
                                </div>
                                <span>support@rentwheels.com</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                    <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <span>123 Drive Street, Auto City</span>
                            </li>
                        </ul>
                    </div>

                    {/* Social Media */}
                    <div>
                        <h4 className="text-lg font-bold mb-4">Follow Us</h4>
                        <div className="flex space-x-4 mb-6">
                            {["Facebook", "Twitter", "Instagram", "LinkedIn"].map((platform) => (
                                <a
                                    key={platform}
                                    href="#"
                                    className="w-10 h-10 rounded-full bg-base-300 hover:bg-primary hover:text-primary-content transition-all duration-300 flex items-center justify-center group"
                                    aria-label={platform}
                                >
                                    <span className="group-hover:scale-110 transition-transform">{platform[0]}</span>
                                </a>
                            ))}
                        </div>
                        <div className="space-y-2">
                            <Link
                                to="/terms"
                                className="text-sm opacity-70 hover:opacity-100 hover:text-primary transition"
                            >
                                Terms & Conditions
                            </Link>
                            <br />
                            <Link
                                to="/privacy"
                                className="text-sm opacity-70 hover:opacity-100 hover:text-primary transition"
                            >
                                Privacy Policy
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="border-t border-base-300 mt-8 pt-8 text-center opacity-70">
                    <p>© {new Date().getFullYear()} RentWheels. All rights reserved.</p>
                    <p className="text-sm mt-2">Making every journey memorable</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;