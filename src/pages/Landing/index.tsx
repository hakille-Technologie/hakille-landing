import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Brain, Shield, Sparkles, Zap, Globe, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';
import { KeyMetrics } from './components/landing/KeyMetrics';
import { TeamSection } from './components/landing/TeamSection';
import { NewsletterSection } from './components/landing/NewsletterSection';
import { NeuralNetworkVisual, FloatingParticles } from '@/components/Common/AnimatedVisuals';

// Animations
const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const transitionProps = {
  duration: 0.6,
  ease: [0.22, 1, 0.36, 1]
};

// Animated background particles
function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Gradient orbs */}
      <motion.div
        className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, hsl(243 75% 59% / 0.4), transparent 70%)' }}
        animate={{ scale: [1, 1.2, 1], x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-20 -left-40 w-80 h-80 rounded-full opacity-15"
        style={{ background: 'radial-gradient(circle, hsl(280 70% 55% / 0.4), transparent 70%)' }}
        animate={{ scale: [1, 1.3, 1], x: [0, -20, 0], y: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/3 left-1/2 w-64 h-64 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, hsl(200 80% 55% / 0.3), transparent 70%)' }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(hsl(243 75% 59%) 1px, transparent 1px),
                           linear-gradient(90deg, hsl(243 75% 59%) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />
    </div>
  );
}

const LandingPage = () => {
  return (
    <div className="flex flex-col">
      {/* Padding pour compenser la navbar fixe */}
      <div className="pt-16"></div>

      <main className="flex-1 pt-8">
        {/* Hero Section */}
        <section className="relative py-24 md:py-32 overflow-hidden">
          <HeroBackground />
          <FloatingParticles count={15} />

          <div className="container px-4 mx-auto relative z-10">
            <motion.div
              className="max-w-4xl mx-auto text-center"
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={transitionProps}
            >
              {/* Badge */}
              <motion.div
                className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-4 py-1.5 mb-8 text-sm font-medium border border-primary/20"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                <Sparkles className="w-4 h-4" />
                Hakille signifie "intelligence" en peulh
              </motion.div>

              {/* Titre principal */}
              <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-[1.1]">
                <span className="gradient-text">L'intelligence</span>
                <br />
                <span>au service de</span>
                <br />
                <span className="gradient-text">l'humanité</span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                Nous développons la prochaine génération d'Intelligence Artificielle Générale (AGI) pour relever les défis les plus complexes de notre temps.
              </p>

              {/* Double CTA */}
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="px-8 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-shadow" asChild>
                  <Link to="/contact">
                    Nous contacter
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="px-8" asChild>
                  <Link to="/research">
                    <Brain className="mr-2 h-4 w-4" />
                    Explorer la recherche
                  </Link>
                </Button>
              </div>

              {/* Stats */}
              <motion.div
                className="mt-16 grid grid-cols-3 gap-8 max-w-xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                {[
                  { value: 'AGI', label: 'Recherche' },
                  { value: '100%', label: 'Éthique' },
                  { value: '∞', label: 'Ambition' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-2xl md:text-3xl font-bold gradient-text">{stat.value}</div>
                    <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                  </div>
                ))}
              </motion.div>

              {/* Hero AI Brain Image */}
              <motion.div
                className="mt-16 max-w-lg mx-auto"
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.8 }}
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-primary/20">
                  <img
                    src="/images/hero-ai-brain.png"
                    alt="Hakille AI Brain - Intelligence Artificielle"
                    className="w-full h-auto rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent rounded-2xl" />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Missions Section */}
        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <motion.div
              className="text-center max-w-3xl mx-auto mb-16"
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              transition={transitionProps}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center justify-center rounded-full bg-primary/10 text-primary px-4 py-1 mb-4 border border-primary/20">
                <Brain className="w-4 h-4 mr-2" />
                Notre mission
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Développer une IA responsable et bénéfique</h2>
              <p className="text-muted-foreground text-lg">
                Chez Hakille, nous repoussons les frontières de l'intelligence artificielle tout en garantissant que nos innovations servent l'humanité de manière éthique et sécurisée.
              </p>
            </motion.div>

            <motion.div
              className="grid md:grid-cols-3 gap-8 mt-12"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {[
                {
                  title: "Recherche en AGI",
                  description: "Des modèles qui comprennent et s'adaptent à des contextes variés avec une intelligence généraliste.",
                  icon: Brain,
                  gradient: "from-indigo-500 to-blue-500"
                },
                {
                  title: "Applications IA avancées",
                  description: "Solutions concrètes pour transformer les industries grâce à l'IA de pointe.",
                  icon: Zap,
                  gradient: "from-amber-500 to-orange-500"
                },
                {
                  title: "IA éthique et sécurisée",
                  description: "Développement responsable avec des garanties de sécurité et d'alignement aux valeurs humaines.",
                  icon: Shield,
                  gradient: "from-emerald-500 to-green-500"
                }
              ].map((feature) => (
                <motion.div
                  key={feature.title}
                  variants={fadeInUp}
                  transition={transitionProps}
                  className="group"
                >
                  <div className="h-full p-6 rounded-xl border bg-background/60 backdrop-blur-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Applications Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5"></div>
          <div className="container px-4 mx-auto relative z-10">
            <motion.div
              className="text-center max-w-3xl mx-auto mb-16"
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              transition={transitionProps}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center justify-center rounded-full bg-primary/10 text-primary px-4 py-1 mb-4 border border-primary/20">
                <Lightbulb className="w-4 h-4 mr-2" />
                Nos solutions
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Applications concrètes de notre IA</h2>
              <p className="text-muted-foreground text-lg">
                Hakille développe des solutions d'IA qui répondent aux défis contemporains dans divers secteurs.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6 mt-16">
              {[
                {
                  title: "Santé et Biomédecine",
                  description: "Modèles d'IA pour la découverte de médicaments, le diagnostic médical et la médecine personnalisée.",
                  icon: "🏥",
                  gradient: "from-blue-500/10 to-cyan-500/10",
                  border: "border-l-4 border-blue-500"
                },
                {
                  title: "Recherche Scientifique",
                  description: "Outils d'accélération de la recherche et simulation de phénomènes complexes en physique et chimie.",
                  icon: "🔬",
                  gradient: "from-purple-500/10 to-violet-500/10",
                  border: "border-l-4 border-purple-500"
                },
                {
                  title: "Développement Durable",
                  description: "IA pour l'optimisation énergétique, la prédiction climatique et la gestion des ressources naturelles.",
                  icon: "🌍",
                  gradient: "from-green-500/10 to-emerald-500/10",
                  border: "border-l-4 border-green-500"
                },
                {
                  title: "Éducation et Formation",
                  description: "Apprentissage personnalisé et systèmes tutoriels intelligents adaptés à chaque apprenant.",
                  icon: "📚",
                  gradient: "from-amber-500/10 to-orange-500/10",
                  border: "border-l-4 border-amber-500"
                }
              ].map((app, i) => (
                <motion.div
                  key={app.title}
                  variants={fadeInUp}
                  initial="initial"
                  whileInView="animate"
                  transition={{ ...transitionProps, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className={`group p-6 bg-gradient-to-br ${app.gradient} backdrop-blur-sm rounded-xl shadow-sm ${app.border} hover:shadow-lg hover:-translate-y-1 transition-all duration-300`}
                >
                  <div className="flex items-start gap-4">
                    <span className="text-3xl">{app.icon}</span>
                    <div>
                      <h3 className="text-xl font-semibold mb-3">{app.title}</h3>
                      <p className="text-muted-foreground">{app.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button size="lg" variant="outline" className="px-8" asChild>
                <Link to="/applications">
                  Explorer toutes nos applications
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Key Metrics */}
        <KeyMetrics />

        {/* Team Section */}
        <TeamSection />

        {/* Newsletter */}
        <NewsletterSection />

        {/* Call-to-Action Section */}
        <section className="py-24 relative overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-primary/10 to-primary/5"></div>
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10"
            style={{ background: 'radial-gradient(circle, hsl(243 75% 59%), transparent 70%)' }}
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />

          <div className="container px-4 mx-auto relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <Globe className="w-12 h-12 mx-auto mb-6 text-primary" />
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Intéressé par notre vision de l'IA ?</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Nous développons des solutions d'intelligence artificielle innovantes. Contactez-nous pour en savoir plus sur nos projets et notre approche de l'IA responsable.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Button size="lg" className="px-8 shadow-lg shadow-primary/25" asChild>
                    <Link to="/contact">
                      Nous contacter
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" className="px-8" asChild>
                    <Link to="/about">
                      En savoir plus
                    </Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default LandingPage;