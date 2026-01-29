import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Calendar, PlusCircle, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ userRole, onLogout }) => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Events', path: '/events' },
    ];

    const handleLogout = () => {
        onLogout();
        navigate('/login');
    };

    return (
        <nav className="fixed w-full z-50 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <Link to="/" className="flex items-center gap-2">
                        <Calendar className="h-8 w-8 text-indigo-600 dark:text-indigo-500" />
                        <span className="font-bold text-xl text-zinc-900 dark:text-white tracking-tight">
                            KiTE
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${location.pathname === link.path
                                        ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20'
                                        : 'text-zinc-600 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-zinc-50 dark:hover:bg-zinc-800'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            {userRole === 'faculty' && (
                                <Link
                                    to="/create-event"
                                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                                >
                                    <PlusCircle className="h-4 w-4" />
                                    <span>Create Event</span>
                                </Link>
                            )}
                            <div className="ml-4 pl-4 border-l border-zinc-300 dark:border-zinc-700">
                                <span className="text-sm text-zinc-600 dark:text-zinc-400 mr-4">
                                    {userRole === 'faculty' ? '👨‍🏫 Faculty' : '👨‍🎓 Student'}
                                </span>
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-2 text-zinc-600 dark:text-zinc-300 hover:text-red-600 dark:hover:text-red-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                                >
                                    <LogOut className="h-4 w-4" />
                                    <span>Logout</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 focus:outline-none"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white dark:bg-zinc-900 border-b border-zinc-800"
                    >
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className={`block px-3 py-2 rounded-md text-base font-medium ${location.pathname === link.path
                                        ? 'text-indigo-600 bg-indigo-50 dark:bg-indigo-900/20'
                                        : 'text-zinc-600 dark:text-zinc-300 hover:text-indigo-600'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            {userRole === 'faculty' && (
                                <Link
                                    to="/create-event"
                                    onClick={() => setIsOpen(false)}
                                    className={`flex items-center gap-2 block px-3 py-2 rounded-md text-base font-medium ${location.pathname === '/create-event'
                                        ? 'text-indigo-600 bg-indigo-50 dark:bg-indigo-900/20'
                                        : 'text-zinc-600 dark:text-zinc-300 hover:text-indigo-600'
                                        }`}
                                >
                                    <PlusCircle className="h-4 w-4" />
                                    <span>Create Event</span>
                                </Link>
                            )}
                            <div className="border-t border-zinc-300 dark:border-zinc-700 mt-2 pt-2">
                                <p className="px-3 py-2 text-sm text-zinc-600 dark:text-zinc-400">
                                    {userRole === 'faculty' ? '👨‍🏫 Faculty' : '👨‍🎓 Student'}
                                </p>
                                <button
                                    onClick={() => {
                                        setIsOpen(false);
                                        handleLogout();
                                    }}
                                    className="flex items-center gap-2 w-full px-3 py-2 rounded-md text-base font-medium text-zinc-600 dark:text-zinc-300 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
                                >
                                    <LogOut className="h-4 w-4" />
                                    <span>Logout</span>
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
