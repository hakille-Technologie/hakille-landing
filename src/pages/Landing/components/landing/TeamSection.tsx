import { motion } from 'framer-motion';
import { Linkedin, Github, Twitter } from 'lucide-react';

const team = [
    {
        name: 'Diallo Amadou',
        role: 'Fondateur & CEO',
        bio: 'Visionnaire passionné par l\'IA et son potentiel pour transformer l\'Afrique et le monde.',
        avatar: '👤',
        links: {
            twitter: '#',
            linkedin: '#',
            github: '#',
        },
    },
];

const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
};

const staggerContainer = {
    animate: {
        transition: { staggerChildren: 0.15 },
    },
};

export function TeamSection() {
    return (
        <section className="py-24 bg-muted/20">
            <div className="container px-4 mx-auto">
                <motion.div
                    className="text-center max-w-3xl mx-auto mb-16"
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                    <div className="inline-flex items-center justify-center rounded-full bg-primary/10 text-primary px-4 py-1 mb-4 border border-primary/20">
                        🏛️ Notre équipe
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">
                        Les esprits derrière Hakille
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        Une équipe passionnée qui repousse les limites de l'intelligence artificielle au service de l'humanité.
                    </p>
                </motion.div>

                <motion.div
                    className="flex justify-center"
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                >
                    {team.map((member) => (
                        <motion.div
                            key={member.name}
                            variants={fadeInUp}
                            transition={{ duration: 0.6 }}
                            className="group max-w-sm w-full"
                        >
                            <div className="relative p-8 rounded-2xl border bg-background/60 backdrop-blur-sm hover:shadow-xl transition-all duration-300 text-center overflow-hidden">
                                {/* Gradient Background Effect */}
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <div className="relative z-10">
                                    {/* Avatar */}
                                    <motion.div
                                        className="w-24 h-24 mx-auto mb-5 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-4xl shadow-lg shadow-primary/20"
                                        whileHover={{ scale: 1.05 }}
                                    >
                                        {member.avatar}
                                    </motion.div>

                                    <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                                    <p className="text-primary font-medium text-sm mb-3">{member.role}</p>
                                    <p className="text-muted-foreground text-sm mb-5 leading-relaxed">{member.bio}</p>

                                    {/* Social Links */}
                                    <div className="flex justify-center gap-3">
                                        {[
                                            { href: member.links.twitter, icon: Twitter },
                                            { href: member.links.linkedin, icon: Linkedin },
                                            { href: member.links.github, icon: Github },
                                        ].map((social, i) => {
                                            const Icon = social.icon;
                                            return (
                                                <motion.a
                                                    key={i}
                                                    href={social.href}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="w-9 h-9 flex items-center justify-center rounded-full bg-muted hover:bg-primary/10 transition-colors"
                                                    whileHover={{ y: -2 }}
                                                >
                                                    <Icon className="w-4 h-4" />
                                                </motion.a>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Join the team CTA */}
                <motion.div
                    className="text-center mt-12"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                >
                    <p className="text-muted-foreground mb-2">Envie de nous rejoindre ?</p>
                    <a
                        href="/careers"
                        className="inline-flex items-center gap-1 text-primary font-medium hover:underline underline-offset-4"
                    >
                        Voir les offres →
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
