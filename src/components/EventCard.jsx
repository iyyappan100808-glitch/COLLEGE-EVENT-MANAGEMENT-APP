import React from 'react';
import { Calendar, MapPin, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const EventCard = ({ event }) => {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-zinc-50 dark:bg-zinc-900 rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-xl dark:shadow-indigo-500/10 transition-shadow duration-300"
        >
            <div className="relative h-48 overflow-hidden">
                <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 dark:bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-indigo-600 dark:text-indigo-400 border border-zinc-200 dark:border-zinc-700">
                    {event.category}
                </div>
            </div>

            <div className="p-5">
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2 line-clamp-1">
                    {event.title}
                </h3>

                <div className="space-y-2 mb-4">
                    <div className="flex items-center text-zinc-600 dark:text-zinc-400 text-sm">
                        <Calendar className="h-4 w-4 mr-2 text-indigo-500" />
                        <span>{new Date(event.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                    <div className="flex items-center text-zinc-600 dark:text-zinc-400 text-sm">
                        <Clock className="h-4 w-4 mr-2 text-indigo-500" />
                        <span>{event.time}</span>
                    </div>
                    <div className="flex items-center text-zinc-600 dark:text-zinc-400 text-sm">
                        <MapPin className="h-4 w-4 mr-2 text-indigo-500" />
                        <span>{event.location}</span>
                    </div>
                </div>

                <Link
                    to={`/events/${event.id}`}
                    className="block w-full text-center bg-zinc-900 dark:bg-white text-white dark:text-black py-2 rounded-lg font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
                >
                    View Details
                </Link>
            </div>
        </motion.div>
    );
};

export default EventCard;
