import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Mail, CheckCircle, ArrowRight } from 'lucide-react';

export function NewsletterSection() {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setSubmitted(true);
            setEmail('');
        }
    };

    return (
        <section className="py-24 relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-primary/10 to-purple-500/5" />
            <motion.div
                className="absolute -top-20 -right-20 w-72 h-72 rounded-full opacity-10"
                style={{ background: 'radial-gradient(circle, hsl(243 75% 59%), transparent 70%)' }}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />

            <div className="container px-4 mx-auto relative z-10">
                <motion.div
                    className="max-w-2xl mx-auto text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6 border border-primary/20">
                        <Mail className="w-7 h-7 text-primary" />
                    </div>

                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Restez informé
                    </h2>
                    <p className="text-muted-foreground text-lg mb-8">
                        Recevez nos dernières actualités sur les avancées de l'IA, nos recherches et les opportunités de collaboration.
                    </p>

                    {submitted ? (
                        <motion.div
                            className="flex items-center justify-center gap-3 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                        >
                            <CheckCircle className="w-5 h-5" />
                            <span className="font-medium">Merci ! Vous recevrez bientôt de nos nouvelles.</span>
                        </motion.div>
                    ) : (
                        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                            <div className="relative flex-1">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="votre@email.com"
                                    required
                                    className="w-full pl-10 pr-4 py-3 rounded-xl border bg-background/80 backdrop-blur-sm text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                                />
                            </div>
                            <Button
                                type="submit"
                                size="lg"
                                className="px-6 rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-shadow"
                            >
                                S'inscrire
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </form>
                    )}

                    <p className="text-xs text-muted-foreground mt-4">
                        Pas de spam. Vous pouvez vous désinscrire à tout moment.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
