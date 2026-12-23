"use client";

import { motion } from "framer-motion";

const Rise = ({ children, className, delay = 0 }) => (
    <motion.div className={className} initial={{ y: 40 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay }}>
        {children}
    </motion.div>
);

export default Rise;
