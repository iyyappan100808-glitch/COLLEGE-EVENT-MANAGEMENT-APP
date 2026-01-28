import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import EventCard from '../components/EventCard';
import { events } from '../data/events';

const Home = () => {
    const featuredEvents = events.slice(0, 3);

    return (
        <div className="min-h-screen pt-16">
            {/* Hero Section */}
            <section className="relative px-4 sm:px-6 lg:px-8 py-20 lg:py-32 overflow-hidden">
                <div className="absolute inset-0 -z-10">
                    <div className="absolute inset-0 bg-gradient-to-tr from-indigo-100 via-white to-purple-100 dark:from-zinc-900 dark:via-zinc-950 dark:to-indigo-950/30 opacity-60"></div>
                    <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
                    <div className="absolute top-40 -left-20 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl"></div>
                </div>

                <div className="max-w-7xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300 mb-6 border border-indigo-200 dark:border-indigo-800">
                            <Sparkles className="h-4 w-4 mr-2" />
                            The Ultimate Campus Experience
                        </span>
                        <h1 className="text-5xl md:text-7xl font-extrabold text-zinc-900 dark:text-white tracking-tight mb-6">
                            Discover & Manage <br />
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">
                                College Events
                            </span>
                        </h1>
                        <p className="max-w-2xl mx-auto text-xl text-zinc-600 dark:text-zinc-400 mb-10">
                            Stay updated with the latest workshops, hackathons, and cultural fests.
                            Never miss a moment of campus life.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                to="/events"
                                className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-500/25"
                            >
                                Explore Events
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                            <Link
                                to="/create-event"
                                className="inline-flex items-center justify-center px-8 py-3 border border-zinc-300 dark:border-zinc-700 text-base font-medium rounded-lg text-zinc-700 dark:text-zinc-300 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all"
                            >
                                Host an Event
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Featured Events */}
            <section className="py-20 bg-white dark:bg-zinc-950">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                                Upcoming Highlights
                            </h2>
                            <p className="text-zinc-600 dark:text-zinc-400">
                                Check out the most anticipated events of the semester.
                            </p>
                        </div>
                        <Link
                            to="/events"
                            className="hidden sm:flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium"
                        >
                            View all events <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredEvents.map((event) => (
                            <EventCard key={event.id} event={event} />
                        ))}
                    </div>

                    <div className="mt-10 sm:hidden text-center">
                        <Link
                            to="/events"
                            className="inline-flex items-center text-indigo-600 font-medium"
                        >
                            View all events <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
