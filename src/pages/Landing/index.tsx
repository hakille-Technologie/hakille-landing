import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Brain, Shield, Sparkles, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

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

const LandingPage = () => {
  return (
    <div className="flex flex-col">
      {/* Padding pour compenser la navbar fixe */}
      <div className="pt-16"></div>

      <main className="flex-1 pt-16">
        {/* Hero Section */}
        <section className="py-24 bg-gradient-to-b from-background via-background to-muted/10">
          <div className="container px-4 mx-auto">
            <motion.div
              className="max-w-4xl mx-auto text-center"
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={transitionProps}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/70">Hakille</span>
                <span className="block text-xl md:text-2xl font-medium text-muted-foreground mt-2">L'intelligence au service de l'humanité</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Nous développons la prochaine génération d'Intelligence Artificielle Générale (AGI) pour relever les défis les plus complexes de notre temps.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" asChild>
                  <Link to="/contact">
                    Contactez-nous
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              
              <motion.div 
                className="mt-10 inline-flex items-center text-sm text-muted-foreground"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <span className="inline-block rounded-full bg-primary/10 text-primary px-2 py-1 mr-2 text-xs font-medium">
                  Hakille signifie "intelligence" en peulh
                </span>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Missions Section */}
        <section className="py-20 bg-muted/10">
          <div className="container px-4 mx-auto">
            <motion.div 
              className="text-center max-w-3xl mx-auto mb-16"
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              transition={transitionProps}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center justify-center rounded-full bg-primary/10 text-primary px-4 py-1 mb-4">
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
                  color: "bg-blue-500/10 text-blue-500"
                },
                {
                  title: "Applications IA avancées",
                  description: "Solutions concrètes pour transformer les industries grâce à l'IA de pointe.",
                  icon: Zap,
                  color: "bg-amber-500/10 text-amber-500"
                },
                {
                  title: "IA éthique et sécurisée",
                  description: "Développement responsable avec des garanties de sécurité et d'alignement aux valeurs humaines.",
                  icon: Shield,
                  color: "bg-green-500/10 text-green-500"
                }
              ].map((feature) => (
                <motion.div
                  key={feature.title}
                  variants={fadeInUp}
                  transition={transitionProps}
                  className="group"
                >
                  <div className="h-full p-6 rounded-xl border bg-background/60 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                    <div className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center mb-4`}>
                      <feature.icon className="w-6 h-6" />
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
        <section className="py-24 bg-gradient-to-br from-background to-primary/5">
          <div className="container px-4 mx-auto">
            <motion.div 
              className="text-center max-w-3xl mx-auto mb-16"
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              transition={transitionProps}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center justify-center rounded-full bg-primary/10 text-primary px-4 py-1 mb-4">
                <Sparkles className="w-4 h-4 mr-2" />
                Nos solutions
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Applications concrètes de notre IA</h2>
              <p className="text-muted-foreground text-lg">
                Hakille développe des solutions d'IA qui répondent aux défis contemporains dans divers secteurs.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 mt-16">
              {[
                {
                  title: "Santé et Biomédecine",
                  description: "Modèles d'IA pour la découverte de médicaments, le diagnostic médical et la médecine personnalisée.",
                  color: "border-l-4 border-blue-500"
                },
                {
                  title: "Recherche Scientifique",
                  description: "Outils d'accélération de la recherche et simulation de phénomènes complexes en physique et chimie.",
                  color: "border-l-4 border-purple-500"
                },
                {
                  title: "Développement Durable",
                  description: "IA pour l'optimisation énergétique, la prédiction climatique et la gestion des ressources naturelles.",
                  color: "border-l-4 border-green-500"
                },
                {
                  title: "Éducation et Formation",
                  description: "Apprentissage personnalisé et systèmes tutoriels intelligents adaptés à chaque apprenant.",
                  color: "border-l-4 border-amber-500"
                }
              ].map((app, i) => (
                <motion.div 
                  key={app.title}
                  variants={fadeInUp}
                  initial="initial"
                  whileInView="animate"
                  transition={{ ...transitionProps, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className={`p-6 bg-background/50 backdrop-blur-sm rounded-lg shadow-sm ${app.color}`}
                >
                  <h3 className="text-xl font-semibold mb-3">{app.title}</h3>
                  <p className="text-muted-foreground">{app.description}</p>
                </motion.div>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <Button size="lg" variant="outline" asChild>
                <Link to="/applications">
                  Explorer toutes nos applications
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Call-to-Action Section */}
        <section className="py-24 bg-primary/5 border-y">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Intéressé par notre vision de l'IA?</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Nous développons des solutions d'intelligence artificielle innovantes. Contactez-nous pour en savoir plus sur nos projets et notre approche de l'IA responsable.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Button size="lg" asChild>
                    <Link to="/contact">
                      Nous contacter
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" asChild>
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