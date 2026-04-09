import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, Lightbulb, GraduationCap, Wifi, Heart, Users } from 'lucide-react';
import { AfricaOutline, FloatingParticles } from '@/components/Common/AnimatedVisuals';

const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
};

const transitionProps = {
    duration: 0.6,
    ease: [0.22, 1, 0.36, 1] as const,
};

const staggerContainer = {
    animate: {
        transition: { staggerChildren: 0.15 },
    },
};

const challenges = [
    {
        title: "Éducation accessible",
        description: "Systèmes d'apprentissage IA adaptés aux langues locales et aux contextes éducatifs africains.",
        icon: GraduationCap,
        color: "from-blue-500 to-indigo-500",
    },
    {
        title: "Santé pour tous",
        description: "Diagnostic médical assisté par IA dans les zones où l'accès aux spécialistes est limité.",
        icon: Heart,
        color: "from-rose-500 to-pink-500",
    },
    {
        title: "Connectivité",
        description: "Solutions IA optimisées pour fonctionner même avec une connectivité limitée ou intermittente.",
        icon: Wifi,
        color: "from-green-500 to-emerald-500",
    },
    {
        title: "Talents locaux",
        description: "Former et accompagner la prochaine génération de chercheurs et ingénieurs IA africains.",
        icon: Users,
        color: "from-amber-500 to-orange-500",
    },
];

const values = [
    {
        emoji: "🌍",
        title: "Penser Afrique d'abord",
        description: "Nos solutions sont conçues pour les réalités africaines, pas adaptées après coup.",
    },
    {
        emoji: "🗣️",
        title: "Langues locales",
        description: "Le peulh, le bambara, le wolof, le swahili — l'IA doit parler nos langues.",
    },
    {
        emoji: "🤝",
        title: "Communauté",
        description: "Construire avec et pour les communautés, pas à leur place.",
    },
    {
        emoji: "🔓",
        title: "Open Source",
        description: "Partager nos outils pour que tout le continent puisse en bénéficier.",
    },
];

function AfricaHeroBackground() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {/* Warm African gradient */}
            <motion.div
                className="absolute -top-20 -right-40 w-[500px] h-[500px] rounded-full opacity-15"
                style={{ background: 'radial-gradient(circle, hsl(35 90% 55% / 0.4), transparent 70%)' }}
                animate={{ scale: [1, 1.2, 1], x: [0, 30, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
                className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full opacity-15"
                style={{ background: 'radial-gradient(circle, hsl(145 60% 40% / 0.4), transparent 70%)' }}
                animate={{ scale: [1, 1.3, 1], y: [0, 20, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
                className="absolute top-1/2 left-1/3 w-72 h-72 rounded-full opacity-10"
                style={{ background: 'radial-gradient(circle, hsl(15 80% 50% / 0.3), transparent 70%)' }}
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            />
        </div>
    );
}

const AfricaPage = () => {
    return (
        <div className="flex flex-col">
            <div className="pt-16"></div>

            <main className="flex-1 pt-8">
                {/* Hero */}
                <section className="relative py-24 md:py-32 overflow-hidden">
                    <AfricaHeroBackground />

                    <div className="container px-4 mx-auto relative z-10">
                        <motion.div
                            className="max-w-4xl mx-auto text-center"
                            initial="initial"
                            whileInView="animate"
                            viewport={{ once: true }}
                            variants={fadeInUp}
                            transition={transitionProps}
                        >
                            <motion.div
                                className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 px-4 py-1.5 mb-8 text-sm font-medium border border-amber-500/20"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.2 }}
                            >
                                <Globe className="w-4 h-4" />
                                L'IA pour et par l'Afrique
                            </motion.div>

                            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-[1.1]">
                                <span className="text-5xl md:text-7xl">🌍</span>
                                <br />
                                L'Afrique au cœur
                                <br />
                                <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-500 via-orange-500 to-red-500">
                                    de notre vision
                                </span>
                            </h1>

                            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                                Hakille est née en Afrique, pour l'Afrique — et pour le monde. Nous croyons que les solutions d'IA les plus puissantes viendront de ceux qui comprennent les défis du terrain.
                            </p>

                            <div className="flex flex-wrap justify-center gap-4">
                                <Button size="lg" className="px-8 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white shadow-lg shadow-amber-500/25 border-0" asChild>
                                    <Link to="/contact">
                                        Rejoindre la mission
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                                <Button variant="outline" size="lg" className="px-8" asChild>
                                    <Link to="/about">
                                        <Lightbulb className="mr-2 h-4 w-4" />
                                        Notre histoire
                                    </Link>
                                </Button>
                            </div>
                        </motion.div>

                        {/* Africa AI Image */}
                        <motion.div
                            className="mt-16 max-w-md mx-auto"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5, duration: 1 }}
                        >
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-amber-500/20">
                                <img
                                    src="/images/africa-ai-tech.png"
                                    alt="L'Afrique connectée par l'intelligence artificielle"
                                    className="w-full h-auto rounded-2xl"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent rounded-2xl" />
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Floating particles for ambiance */}
                <FloatingParticles count={12} color="hsl(35, 90%, 55%)" />

                {/* Why Africa */}
                <section className="py-24 bg-muted/30">
                    <div className="container px-4 mx-auto">
                        <motion.div
                            className="text-center max-w-3xl mx-auto mb-16"
                            variants={fadeInUp}
                            initial="initial"
                            whileInView="animate"
                            viewport={{ once: true }}
                            transition={transitionProps}
                        >
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">
                                Pourquoi l'Afrique ?
                            </h2>
                            <p className="text-muted-foreground text-lg leading-relaxed">
                                L'Afrique abrite <strong>1,4 milliard de personnes</strong>, une jeunesse dynamique et des défis uniques. L'IA peut transformer l'éducation, la santé, l'agriculture et l'accès à l'information — si elle est construite par ceux qui vivent ces réalités.
                            </p>
                        </motion.div>

                        <motion.div
                            className="grid md:grid-cols-2 gap-6"
                            variants={staggerContainer}
                            initial="initial"
                            whileInView="animate"
                            viewport={{ once: true }}
                        >
                            {challenges.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <motion.div
                                        key={item.title}
                                        variants={fadeInUp}
                                        transition={transitionProps}
                                        className="group"
                                    >
                                        <div className="h-full p-6 rounded-xl border bg-background/60 backdrop-blur-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                            <div className="flex items-start gap-4">
                                                <div className={`w-12 h-12 shrink-0 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg`}>
                                                    <Icon className="w-6 h-6 text-white" />
                                                </div>
                                                <div>
                                                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                                                    <p className="text-muted-foreground">{item.description}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    </div>
                </section>

                {/* Values */}
                <section className="py-24">
                    <div className="container px-4 mx-auto">
                        <motion.div
                            className="text-center max-w-3xl mx-auto mb-16"
                            variants={fadeInUp}
                            initial="initial"
                            whileInView="animate"
                            viewport={{ once: true }}
                            transition={transitionProps}
                        >
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">
                                Nos engagements pour l'Afrique
                            </h2>
                            <p className="text-muted-foreground text-lg">
                                Des principes qui guident chacune de nos décisions.
                            </p>
                        </motion.div>

                        <motion.div
                            className="grid grid-cols-2 md:grid-cols-4 gap-6"
                            variants={staggerContainer}
                            initial="initial"
                            whileInView="animate"
                            viewport={{ once: true }}
                        >
                            {values.map((value) => (
                                <motion.div
                                    key={value.title}
                                    variants={fadeInUp}
                                    transition={transitionProps}
                                    className="group"
                                >
                                    <div className="text-center p-6 rounded-2xl border bg-background/60 backdrop-blur-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                                        <span className="text-4xl block mb-4">{value.emoji}</span>
                                        <h3 className="font-semibold mb-2">{value.title}</h3>
                                        <p className="text-sm text-muted-foreground">{value.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* Quote / Vision */}
                <section className="py-24 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-orange-500/10 to-red-500/5" />
                    <motion.div
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-10"
                        style={{ background: 'radial-gradient(circle, hsl(35 90% 55%), transparent 70%)' }}
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    />

                    <div className="container px-4 mx-auto relative z-10">
                        <motion.div
                            className="max-w-3xl mx-auto text-center"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <blockquote className="text-2xl md:text-3xl font-bold mb-6 leading-snug italic">
                                "L'intelligence artificielle ne doit pas être un luxe réservé à quelques-uns. Elle doit être un outil au service de tous, partout."
                            </blockquote>
                            <p className="text-primary font-medium">— Diallo Amadou, Fondateur de Hakille</p>

                            <div className="mt-12 flex flex-wrap justify-center gap-4">
                                <Button size="lg" className="px-8 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white shadow-lg border-0" asChild>
                                    <Link to="/contact">
                                        Collaborer avec nous
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                                <Button variant="outline" size="lg" className="px-8" asChild>
                                    <Link to="/careers">
                                        Rejoindre l'équipe
                                    </Link>
                                </Button>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default AfricaPage;
