import { motion } from 'framer-motion';
import { Brain, Users, FileText, Smartphone } from 'lucide-react';

const stats = [
    { name: 'Fondateur', value: '1', icon: Users, color: 'from-purple-500 to-violet-500' },
    { name: 'Application', value: '1', icon: Smartphone, color: 'from-cyan-500 to-blue-500' },
    { name: 'Publications', value: '0', icon: FileText, color: 'from-blue-500 to-indigo-500', soon: true },
    { name: 'Modèles IA', value: '0', icon: Brain, color: 'from-amber-500 to-orange-500', soon: true },
];

const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
};

const staggerContainer = {
    animate: {
        transition: { staggerChildren: 0.1 },
    },
};

export function KeyMetrics() {
    return (
        <section className="py-24 relative overflow-hidden">
            {/* Subtle pattern */}
            <div
                className="absolute inset-0 opacity-[0.02]"
                style={{
                    backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--primary)) 1px, transparent 0)`,
                    backgroundSize: '40px 40px',
                }}
            />

            <div className="container px-4 mx-auto relative z-10">
                <motion.div
                    className="text-center max-w-3xl mx-auto mb-16"
                    variants={fadeInUp}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Hakille aujourd'hui
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        Un projet ambitieux qui commence — chaque grand voyage débute par un premier pas.
                    </p>
                </motion.div>

                <motion.div
                    className="grid grid-cols-2 md:grid-cols-4 gap-6"
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                >
                    {stats.map((stat) => {
                        const Icon = stat.icon;
                        return (
                            <motion.div
                                key={stat.name}
                                variants={fadeInUp}
                                transition={{ duration: 0.5 }}
                                className="group"
                            >
                                <div className="text-center p-6 rounded-2xl border bg-background/60 backdrop-blur-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
                                    {stat.soon && (
                                        <span className="absolute top-3 right-3 text-[10px] font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                                            Bientôt
                                        </span>
                                    )}
                                    <div className={`w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                                        <Icon className="w-6 h-6 text-white" />
                                    </div>
                                    <div className="text-3xl md:text-4xl font-bold mb-2">
                                        {stat.value}
                                    </div>
                                    <p className="text-sm text-muted-foreground">{stat.name}</p>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
