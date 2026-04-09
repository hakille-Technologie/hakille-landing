import { motion } from 'framer-motion';

export function LoadingSkeleton() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 pt-24">
            <motion.div
                className="flex flex-col items-center gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
            >
                {/* Animated loading dots */}
                <div className="flex items-center gap-2">
                    {[0, 1, 2].map((i) => (
                        <motion.div
                            key={i}
                            className="w-3 h-3 rounded-full bg-primary/60"
                            animate={{
                                scale: [1, 1.3, 1],
                                opacity: [0.4, 1, 0.4],
                            }}
                            transition={{
                                duration: 1,
                                repeat: Infinity,
                                delay: i * 0.2,
                            }}
                        />
                    ))}
                </div>
                <p className="text-sm text-muted-foreground">Chargement...</p>
            </motion.div>
        </div>
    );
}
