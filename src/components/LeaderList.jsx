import React from 'react';
import LeaderCard from './LeaderCard';
import { motion } from 'framer-motion';

const LeaderList = ({ leaders }) => {
    if (leaders.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                <p className="text-xl">No leaders found matching your criteria.</p>
            </div>
        );
    }

    return (
        <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
            {leaders.map((leader) => (
                <LeaderCard key={leader.id} leader={leader} />
            ))}
        </motion.div>
    );
};

export default LeaderList;
