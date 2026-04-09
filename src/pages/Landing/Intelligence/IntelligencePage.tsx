// IntelligencePage Component
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, BrainCircuit, Cpu, Database, Fingerprint, FlaskConical, Layers, Network, Zap } from 'lucide-react';
import { BrainCircuit as BrainCircuitVisual, FloatingParticles } from '@/components/Common/AnimatedVisuals';

// Animations
const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 }
};

const transitionProps = {
  duration: 0.6,
  ease: [0.22, 1, 0.36, 1]
};

const IntelligencePage = () => {
  return (
    <div className="flex flex-col">
      <main className="py-24 bg-gradient-to-b from-background via-background to-muted/10 relative overflow-hidden">
        <FloatingParticles count={12} />
        <div className="container px-4 mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              className="text-center md:text-left"
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              transition={transitionProps}
            >
              <div className="inline-flex items-center justify-center rounded-full bg-primary/10 text-primary px-4 py-1 mb-4">
                <BrainCircuit className="w-4 h-4 mr-2" />
                Hakille Intelligence
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                Notre vision de l'intelligence artificielle
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">
                Nous travaillons à développer une IA capable de comprendre et de traiter différentes formes d'informations de manière unifiée et intelligente.
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4">
                <Button size="lg" asChild>
                  <Link to="/contact">
                    Discuter avec nous
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </motion.div>

            {/* Animated Brain Circuit Visual */}
            <motion.div
              className="hidden md:block"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-primary/20">
                <img
                  src="/images/hero-ai-brain.png"
                  alt="Intelligence Artificielle - Cerveau IA"
                  className="w-full h-auto rounded-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent rounded-2xl" />
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      {/* Key Principles section */}
      <section className="py-24 bg-muted/5">
        <div className="container px-4 mx-auto">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            transition={transitionProps}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Notre approche de l'IA</h2>
            <p className="text-muted-foreground text-lg">
              Nous explorons les frontières de l'intelligence artificielle en nous inspirant des dernières avancées de la recherche pour créer des systèmes plus intelligents et polyvalents.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            {/* Principe 1 */}
            <motion.div
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              transition={{ ...transitionProps, delay: 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="h-full p-6 rounded-xl bg-background/80 backdrop-blur-sm border hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <Layers className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Systèmes multimodaux</h3>
                <p className="text-muted-foreground mb-4">
                  Nous visons à créer des systèmes capables de comprendre et de combiner différents types d'informations (texte, image, audio, vidéo) de manière cohérente.
                </p>
              </div>
            </motion.div>

            {/* Principe 2 */}
            <motion.div
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              transition={{ ...transitionProps, delay: 0.2 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="h-full p-6 rounded-xl bg-background/80 backdrop-blur-sm border hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center mb-4">
                  <Database className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Mémoire et contexte</h3>
                <p className="text-muted-foreground mb-4">
                  Développer des systèmes capables de retenir et d'utiliser des informations importantes sur le long terme pour améliorer leur compréhension.
                </p>
              </div>
            </motion.div>

            {/* Principe 3 */}
            <motion.div
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              transition={{ ...transitionProps, delay: 0.3 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="h-full p-6 rounded-xl bg-background/80 backdrop-blur-sm border hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center mb-4">
                  <Network className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Efficacité et scalabilité</h3>
                <p className="text-muted-foreground mb-4">
                  Nous nous inspirons des dernières recherches pour créer des systèmes plus efficaces capables de traiter de grandes quantités d'informations.
                </p>
              </div>
            </motion.div>

            {/* Principe 4 */}
            <motion.div
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              transition={{ ...transitionProps, delay: 0.4 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="h-full p-6 rounded-xl bg-background/80 backdrop-blur-sm border hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 rounded-lg bg-green-500/10 text-green-500 flex items-center justify-center mb-4">
                  <Cpu className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Architecture modulaire</h3>
                <p className="text-muted-foreground mb-4">
                  Concevoir des systèmes flexibles et évolutifs où différents composants peuvent être combinés pour résoudre des tâches variées.
                </p>
              </div>
            </motion.div>

            {/* Principe 5 */}
            <motion.div
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              transition={{ ...transitionProps, delay: 0.5 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="h-full p-6 rounded-xl bg-background/80 backdrop-blur-sm border hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 rounded-lg bg-purple-500/10 text-purple-500 flex items-center justify-center mb-4">
                  <Fingerprint className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Adaptation intelligente</h3>
                <p className="text-muted-foreground mb-4">
                  Créer des systèmes qui s'adaptent dynamiquement aux différents types de tâches et contextes pour optimiser leurs performances.
                </p>
              </div>
            </motion.div>

            {/* Principe 6 */}
            <motion.div
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              transition={{ ...transitionProps, delay: 0.6 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="h-full p-6 rounded-xl bg-background/80 backdrop-blur-sm border hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center mb-4">
                  <FlaskConical className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Apprentissage continu</h3>
                <p className="text-muted-foreground mb-4">
                  Explorer des approches permettant aux systèmes d'apprendre et de s'améliorer continuellement à partir de nouvelles interactions et données.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Applications section */}
      <section className="py-24 bg-primary/5">
        <div className="container px-4 mx-auto">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            transition={transitionProps}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Applications universelles</h2>
            <p className="text-muted-foreground text-lg">
              Grâce à son architecture universelle, notre IA s'adapte à tous les domaines et cas d'usage pour répondre aux défis les plus complexes.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Recherche scientifique",
                description: "Analyse de publications et aide à la découverte scientifique dans tous les domaines.",
                icon: FlaskConical,
                colorClass: "bg-primary/10 text-primary"
              },
              {
                title: "Santé et médecine",
                description: "Assistance au diagnostic, analyse d'imagerie médicale et recherche pharmaceutique.",
                icon: Fingerprint,
                colorClass: "bg-blue-500/10 text-blue-500"
              },
              {
                title: "Finance et assurance",
                description: "Détection de fraudes, analyse de risques et prédictions de marché avancées.",
                icon: Cpu,
                colorClass: "bg-green-500/10 text-green-500"
              },
              {
                title: "Éducation personnalisée",
                description: "Systèmes d'apprentissage adaptatifs et création de contenus pédagogiques sur mesure.",
                icon: Layers,
                colorClass: "bg-amber-500/10 text-amber-500"
              },
              {
                title: "Industrie 4.0",
                description: "Optimisation des processus industriels, maintenance prédictive et contrôle qualité.",
                icon: Network,
                colorClass: "bg-purple-500/10 text-purple-500"
              },
              {
                title: "Développement durable",
                description: "Modélisation climatique, gestion des ressources et innovations écologiques.",
                icon: Database,
                colorClass: "bg-red-500/10 text-red-500"
              }
            ].map((app, i) => {
              const IconComponent = app.icon;
              return (
                <motion.div
                  key={app.title}
                  variants={fadeInUp}
                  initial="initial"
                  whileInView="animate"
                  transition={{ ...transitionProps, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <div className="h-full p-6 rounded-xl bg-background/80 backdrop-blur-sm border hover:shadow-lg transition-all duration-300">
                    <div className={`w-12 h-12 rounded-lg ${app.colorClass} flex items-center justify-center mb-4`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{app.title}</h3>
                    <p className="text-muted-foreground mb-4">
                      {app.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-muted/5 border-y">
        <div className="container px-4 mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Intéressé par notre vision?</h2>
            <p className="text-muted-foreground mb-8">
              Nous sommes en train de construire l'avenir de l'intelligence artificielle. Contactez-nous pour en savoir plus sur notre approche et nos projets.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link to="/contact">
                  Discuter avec nous
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/about">
                  En savoir plus
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default IntelligencePage;
