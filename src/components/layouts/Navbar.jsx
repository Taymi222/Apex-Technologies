import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import logo from '../../assets/logo.png';

export default function Navbar() {
    const [menuOpen, setMenuOpen] = React.useState(false);

    // Navigation links
    const links = [
        { text: 'Home', link: '/' },
        { text: 'About Us', link: '/about' },
        { text: 'Services', link: '/services' },
        { text: 'Projects', link: '/#projects' },
        { text: 'Contact', link: '/contact' },
    ];

    function toggleMenu() {
        setMenuOpen(!menuOpen);
    }

    function closeMenu() {
        setMenuOpen(false);
    }

    return (
        <nav className="fixed top-0 left-0 w-full bg-white border-b border-slate-100 z-50">
            <div className="max-w-7xl mx-auto px-6">

                {/* Navbar content */}
                <div className="flex items-center justify-between h-[72px]">

                    {/* Logo */}
                    <img
                        src={logo}
                        alt="ApexTech Logo"
                        className="h-9"
                    />

                    {/* Desktop links */}
                    <div className="hidden md:flex gap-8 ">
                        {links.map(function (item) {
                            return (
                                <NavLink
                                    key={item.text}
                                    to={item.link}
                                    className={({ isActive }) =>
                                        `
                                        font-medium
                                        transition-colors
                                        ${
                                            isActive
                                            ? "text-[#3E99DE]"
                                            : "text-slate-600 hover:text-[#3E99DE]"
                                        }
                                        `
                                    }
                                >
                                    {item.text}
                                </NavLink>
                            );
                        })}
                    </div>

                    {/* Desktop button */}
                    <Link
                        to="/contact"
                        className="hidden md:block bg-[#3E99DE] hover:bg-[#1e3a5f] text-white px-6 py-2 rounded-full font-medium transition-colors"
                    >
                        Schedule a Call
                    </Link>

                    {/* Mobile menu button */}
                    <button
                        onClick={toggleMenu}
                        className="md:hidden text-2xl text-slate-600 focus:outline-none"
                    >
                        {menuOpen ? '✕' : '☰'}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {menuOpen && (
                <div className="md:hidden border-t p-4 bg-white">
                    {links.map(function (item) {
                        return (
                            <Link
                                key={item.text}
                                to={item.link}
                                onClick={closeMenu}
                                className="block py-3 text-slate-600 hover:text-blue-600 font-medium"
                            >
                                {item.text}
                            </Link>
                        );
                    })}

                    <Link
                        to="/contact"
                        onClick={closeMenu}
                        className="block mt-4 text-center bg-[#3E99DE] hover:bg-[#1e3a5f] text-white py-3 rounded-full font-medium transition-colors"
                    >
                        Schedule a Call
                    </Link>
                </div>
            )}
        </nav>
    );
}