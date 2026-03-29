import { motion } from 'framer-motion';
import { twMerge } from 'tailwind-merge';

const Card = ({ children, className, hover = true, ...props }) => {
  return (
    <motion.div
      whileHover={hover ? { y: -6, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)' } : {}}
      className={twMerge(
        'glass rounded-2xl p-6 transition-shadow duration-300',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;
