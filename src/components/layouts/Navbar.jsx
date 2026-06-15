import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import logo from '../../assets/logo.png';

export default function Navbar() {
    const [menuOpen, setMenuOpen] = React.useState(false);

    function toggleMenu() {
        setMenuOpen(!menuOpen);
    }

    function closeMenu() {
        setMenuOpen(false);
    }

    return (
        <nav className="fixed top-0 left-0 w-full bg-white border-b border-slate-100 z-50">
            <div className="max-w-7xl mx-auto px-6">

                <div className="flex items-center justify-between h-[72px]">

                    {/* Logo */}
                    <Link to="/">
                        <img
                            src={logo}
                            alt="ApexTech Logo"
                            className="h-9"
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex gap-8">

                        <NavLink
                            to="/"
                            end
                            className={({ isActive }) =>
                                isActive
                                    ? "font-medium text-[#3E99DE]"
                                    : "font-medium text-slate-600 hover:text-[#3E99DE] transition-colors"
                            }
                        >
                            Home
                        </NavLink>

                        <NavLink
                            to="/about"
                            className={({ isActive }) =>
                                isActive
                                    ? "font-medium text-[#3E99DE]"
                                    : "font-medium text-slate-600 hover:text-[#3E99DE] transition-colors"
                            }
                        >
                            About Us
                        </NavLink>

                        <NavLink
                            to="/services"
                            className={({ isActive }) =>
                                isActive
                                    ? "font-medium text-[#3E99DE]"
                                    : "font-medium text-slate-600 hover:text-[#3E99DE] transition-colors"
                            }
                        >
                            Services
                        </NavLink>

                        {/* Projects Section */}
                        <Link
                            to="/#projects"
                            className="font-medium text-slate-600 hover:text-[#3E99DE] transition-colors"
                        >
                            Projects
                        </Link>

                        <NavLink
                            to="/contact"
                            className={({ isActive }) =>
                                isActive
                                    ? "font-medium text-[#3E99DE]"
                                    : "font-medium text-slate-600 hover:text-[#3E99DE] transition-colors"
                            }
                        >
                            Contact
                        </NavLink>

                    </div>

                    {/* CTA Button */}
                    <Link
                        to="/contact"
                        className="hidden md:block bg-[#3E99DE] hover:bg-[#1e3a5f] text-white px-6 py-2 rounded-full font-medium transition-colors"
                    >
                        Schedule a Call
                    </Link>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={toggleMenu}
                        className="md:hidden text-2xl text-slate-600"
                    >
                        {menuOpen ? "✕" : "☰"}
                    </button>

                </div>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden border-t p-4 bg-white">

                    <NavLink
                        to="/"
                        end
                        onClick={closeMenu}
                        className={({ isActive }) =>
                            `block py-3 font-medium ${
                                isActive
                                    ? "text-[#3E99DE]"
                                    : "text-slate-600"
                            }`
                        }
                    >
                        Home
                    </NavLink>

                    <NavLink
                        to="/about"
                        onClick={closeMenu}
                        className={({ isActive }) =>
                            `block py-3 font-medium ${
                                isActive
                                    ? "text-[#3E99DE]"
                                    : "text-slate-600"
                            }`
                        }
                    >
                        About Us
                    </NavLink>

                    <NavLink
                        to="/services"
                        onClick={closeMenu}
                        className={({ isActive }) =>
                            `block py-3 font-medium ${
                                isActive
                                    ? "text-[#3E99DE]"
                                    : "text-slate-600"
                            }`
                        }
                    >
                        Services
                    </NavLink>

                    <Link
                        to="/#projects"
                        onClick={closeMenu}
                        className="block py-3 text-slate-600 font-medium"
                    >
                        Projects
                    </Link>

                    <NavLink
                        to="/contact"
                        onClick={closeMenu}
                        className={({ isActive }) =>
                            `block py-3 font-medium ${
                                isActive
                                    ? "text-[#3E99DE]"
                                    : "text-slate-600"
                            }`
                        }
                    >
                        Contact
                    </NavLink>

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