// AGIPage Component
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { 
  ArrowRight, 
  Sparkles, 
  Brain, 
  Lightbulb, 
  Rocket, 
  Code, 
  Gauge, 
  BookOpen, 
  Shield, 
  Scale, 
  Globe, 
  Workflow
} from 'lucide-react';

// Animations
const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 }
};

const transitionProps = {
  duration: 0.6,
  ease: [0.22, 1, 0.36, 1]
};

// Timeline data
const timeline = [
    {
      year: 2025,
      title: "Fondations universelles",
      description: "Architecture universelle combinant SSM linéaires et mémoire neuronale multi-niveaux, première génération de modèles capables de traiter jusqu'à 2M+ tokens",
      colorClass: "bg-blue-500",
      icon: Brain
    },
    {
      year: 2026,
      title: "Expansion multi-modale",
      description: "Compréhension et génération fluide entre texte, image, audio, vidéo et 3D avec un noyau latent partagé",
      colorClass: "bg-green-500",
      icon: Lightbulb
    },
    {
      year: 2027,
      title: "Raisonnement avancé",
      description: "Capacités de raisonnement causal, abstraction et planification à long terme grâce aux nouvelles architectures mémoire hiérarchiques",
      colorClass: "bg-amber-500",
      icon: BookOpen
    },
    {
      year: 2028,
      title: "Auto-amélioration",
      description: "Systèmes capables d'améliorer leurs propres architectures et d'apprendre continuellement sans supervision",
      colorClass: "bg-purple-500",
      icon: Code
    },
    {
      year: 2029,
      title: "AGI préliminaire",
      description: "Premiers systèmes démontrant une intelligence générale dans la majorité des domaines d'expertise humaine",
      colorClass: "bg-red-500",
      icon: Rocket
    }
  ];
  
  // AGI capabilities
  const capabilities = [
    {
      id: "multi-modal",
      title: "Compréhension multi-modale",
      description: "Traitement unifié de toutes les modalités via un noyau latent universel permettant une compréhension holistique du monde",
      icon: Brain,
      colorClass: "bg-primary/10 text-primary"
    },
    {
      id: "reasoning",
      title: "Raisonnement abstrait",
      description: "Capacité à former des abstractions, à raisonner par analogie et à comprendre des concepts complexes à partir de peu d'exemples",
      icon: Lightbulb,
      colorClass: "bg-blue-500/10 text-blue-500"
    },
    {
      id: "memory",
      title: "Mémoire longue durée",
      description: "Mémoire neuronale multi-niveaux permettant de stocker et récupérer des informations sur des périodes extrêmement longues",
      icon: BookOpen,
      colorClass: "bg-amber-500/10 text-amber-500"
    },
    {
      id: "planning",
      title: "Planification complexe",
      description: "Capacité à élaborer et exécuter des plans sur plusieurs niveaux d'abstraction et horizons temporels",
      icon: Workflow,
      colorClass: "bg-green-500/10 text-green-500"
    },
    {
      id: "self-improvement",
      title: "Auto-amélioration",
      description: "Capacité à modifier sa propre architecture et à s'optimiser de manière continue sans intervention humaine",
      icon: Code,
      colorClass: "bg-purple-500/10 text-purple-500"
    },
    {
      id: "safety",
      title: "Sécurité intrinsèque",
      description: "Mécanismes intégrés assurant l'alignement avec les valeurs humaines et la prévention des comportements nuisibles",
      icon: Shield,
      colorClass: "bg-red-500/10 text-red-500"
    }
  ];
  
  // Principes éthiques
  const ethicalPrinciples = [
    {
      title: "Alignement avec les valeurs humaines",
      description: "Nos systèmes sont conçus pour s'aligner intrinsèquement avec les valeurs humaines fondamentales et pour résister à la dérive d'objectif",
      icon: Scale
    },
    {
      title: "Transparence et explicabilité",
      description: "Architecture permettant de retracer et expliquer les décisions prises par le système à tous les niveaux d'abstraction",
      icon: Lightbulb
    },
    {
      title: "Distribution équitable des bénéfices",
      description: "Engagement à ce que les avantages de l'AGI soient partagés largement et équitablement au sein de la société",
      icon: Globe
    },
    {
      title: "Supervision humaine significative",
      description: "Conservation d'un niveau approprié de contrôle humain sur les systèmes d'IA avancés même lorsqu'ils deviennent plus autonomes",
      icon: Shield
    }
  ];

  const AGIPage = () => {
    return (
      <div className="flex flex-col">
        <main>
          {/* Hero section */}
          <section className="py-24 bg-gradient-to-b from-background via-background to-muted/10">
            <div className="container px-4 mx-auto">
              <motion.div
                className="max-w-4xl mx-auto text-center"
                initial="initial"
                animate="animate"
                variants={fadeInUp}
                transition={transitionProps}
              >
                <div className="inline-flex items-center justify-center rounded-full bg-primary/10 text-primary px-4 py-1 mb-4">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Frontière de l'IA
                </div>
                <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                  Notre vision de l'AGI
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Nous nous intéressons au développement de l'Intelligence Artificielle Générale (AGI) et réfléchissons à son impact potentiel sur l'humanité.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Button size="lg" asChild>
                    <Link to="/contact">
                      Nous contacter
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </section>
          {/* Definition section */}
          <section className="py-24 bg-muted/5">
            <div className="container px-4 mx-auto">
              <div className="grid md:grid-cols-2 gap-16 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <div className="inline-flex items-center justify-center rounded-full bg-primary/10 text-primary px-4 py-1 mb-4">
                    <Brain className="w-4 h-4 mr-2" />
                    Définition
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">Qu'est-ce que l'AGI ?</h2>
                  <p className="text-lg text-muted-foreground mb-6">
                    L'Intelligence Artificielle Générale (AGI) désigne des systèmes capables d'accomplir n'importe quelle tâche intellectuelle qu'un être humain peut réaliser, avec une capacité similaire ou supérieure d'apprentissage, de raisonnement et d'adaptation à de nouveaux contextes.
                  </p>
                  <p className="text-lg text-muted-foreground mb-8">
                    Nous nous intéressons aux défis scientifiques et éthiques que pose le développement d'une telle intelligence artificielle.
                  </p>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-start">
                      <div className="mr-3 mt-1 text-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </div>
                      <span>Compréhension contextuelle profonde</span>
                    </li>
                    <li className="flex items-start">
                      <div className="mr-3 mt-1 text-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </div>
                      <span>Généralisation à de nouvelles tâches</span>
                    </li>
                    <li className="flex items-start">
                      <div className="mr-3 mt-1 text-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </div>
                      <span>Apprentissage continu et cumulatif</span>
                    </li>
                    <li className="flex items-start">
                      <div className="mr-3 mt-1 text-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </div>
                      <span>Raisonnement abstrait et causal</span>
                    </li>
                  </ul>
                </motion.div>

                {/* AGI illustration */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="bg-background/80 backdrop-blur-sm border rounded-xl p-6 shadow-md"
                >
                  <div className="aspect-video rounded-lg bg-muted relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative w-64 h-64">
                        {/* Central brain */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-32 h-32 rounded-full bg-primary/20 flex items-center justify-center">
                            <Brain className="w-12 h-12 text-primary" />
                          </div>
                        </div>
                        
                        {/* Orbital rings */}
                        <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: '30s' }}>
                          <div className="absolute inset-0 border-2 border-dashed border-primary/30 rounded-full"></div>
                        </div>
                        
                        <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: '20s', animationDirection: 'reverse' }}>
                          <div className="absolute inset-0 border-2 border-dashed border-blue-500/30 rounded-full transform rotate-45"></div>
                        </div>
                        
                        {/* Orbital nodes */}
                        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                          <div className="w-12 h-12 rounded-full bg-primary/30 flex items-center justify-center">
                            <Lightbulb className="w-6 h-6 text-primary" />
                          </div>
                        </div>
                        
                        <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2">
                          <div className="w-12 h-12 rounded-full bg-blue-500/30 flex items-center justify-center">
                            <Code className="w-6 h-6 text-blue-500" />
                          </div>
                        </div>
                        
                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2">
                          <div className="w-12 h-12 rounded-full bg-amber-500/30 flex items-center justify-center">
                            <BookOpen className="w-6 h-6 text-amber-500" />
                          </div>
                        </div>
                        
                        <div className="absolute left-0 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
                          <div className="w-12 h-12 rounded-full bg-green-500/30 flex items-center justify-center">
                            <Globe className="w-6 h-6 text-green-500" />
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Decorative elements */}
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/5 via-transparent to-blue-500/5"></div>
                  </div>
                  
                  <div className="mt-8">
                    <div className="text-sm text-muted-foreground">
                      Notre vision de l'AGI intègre un noyau latent universel (centre) connecté à des modules spécialisés qui traitent différentes modalités et capacités, tout en partageant un espace de représentation commun.
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

                    {/* Capabilities section */}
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
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Capacités visées de l'AGI</h2>
                <p className="text-muted-foreground text-lg">
                  Voici les capacités fondamentales qu'un système d'AGI devrait posséder selon notre compréhension du domaine.
                </p>
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
                {capabilities.map((capability, i) => {
                  const IconComponent = capability.icon;
                  return (
                    <motion.div
                      key={capability.id}
                      variants={fadeInUp}
                      initial="initial"
                      whileInView="animate"
                      transition={{ ...transitionProps, delay: i * 0.1 }}
                      viewport={{ once: true }}
                      className="group"
                    >
                      <div className="h-full p-6 rounded-xl bg-background/80 backdrop-blur-sm border hover:shadow-lg transition-all duration-300">
                        <div className={`w-12 h-12 rounded-lg ${capability.colorClass} flex items-center justify-center mb-4`}>
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">{capability.title}</h3>
                        <p className="text-muted-foreground mb-4">
                          {capability.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Ethical principles section */}
          <section className="py-24 bg-gradient-to-b from-background via-muted/5 to-primary/5">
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
                  <Shield className="w-4 h-4 mr-2" />
                  Éthique et sécurité
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Principes éthiques</h2>
                <p className="text-muted-foreground text-lg">
                  Nous croyons que le développement futur de l'AGI devrait être guidé par des principes éthiques solides et une préoccupation constante pour la sécurité.
                </p>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-8 mt-16">
                {ethicalPrinciples.map((principle, i) => {
                  const IconComponent = principle.icon;
                  return (
                    <motion.div
                      key={i}
                      variants={fadeInUp}
                      initial="initial"
                      whileInView="animate"
                      transition={{ ...transitionProps, delay: i * 0.1 }}
                      viewport={{ once: true }}
                      className="group"
                    >
                      <div className="p-6 rounded-xl bg-background/80 backdrop-blur-sm border hover:shadow-lg transition-all duration-300">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                            <IconComponent className="w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold mb-2">{principle.title}</h3>
                            <p className="text-muted-foreground">
                              {principle.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

            </div>
          </section>

          {/* CTA section */}
          <section className="py-24 bg-primary/5">
            <div className="container px-4 mx-auto">
              <div className="max-w-3xl mx-auto text-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">Intéressé par l'AGI ?</h2>
                  <p className="text-muted-foreground text-lg mb-8">
                    Nous sommes une jeune entreprise qui réfléchit à l'avenir de l'intelligence artificielle et à son impact sur l'humanité.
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
                        À propos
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

export default AGIPage;