// ResearchPage Component
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  Braces,
  FileText,
  FlaskConical,
  Layers,
  LineChart,
  Network,
  Trophy,
  Users2
} from 'lucide-react';
import { NeuralNetworkVisual, FloatingParticles } from '@/components/Common/AnimatedVisuals';

// Animations
const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 }
};

const transitionProps = {
  duration: 0.6,
  ease: [0.22, 1, 0.36, 1]
};

// Publications
const publications = [
  {
    id: 'universal-architecture-2025',
    title: 'Architecture universelle d\'IA: Une approche intégrée des modèles multi-modaux',
    authors: ['L. Dupont', 'M. Chen', 'S. Kumar', 'A. Diallo'],
    conference: 'NeurIPS 2025',
    abstract: 'Cette publication présente une architecture universelle d\'IA s\'inspirant des avancées récentes en matière de modèles d\'état d\'espace structuré (SSM) et de mémoire neuronale multi-niveaux pour atteindre une polyvalence et une efficacité sans précédent dans le traitement multi-modal.',
    citation: 'Dupont et al., "Architecture universelle d\'IA: Une approche intégrée des modèles multi-modaux," NeurIPS 2025',
    tags: ['Architecture', 'Multi-modal', 'SSM', 'Mémoire neuronale'],
    href: '/research/papers/universal-architecture'
  },
  {
    id: 'neural-memory-2024',
    title: 'Mémoire neuronale multi-niveaux: Rétention d\'information à long terme dans les modèles de langage',
    authors: ['A. Diallo', 'N. Wang', 'E. Smith'],
    conference: 'ICLR 2024',
    abstract: 'Cette recherche introduit un nouveau mécanisme de mémoire neuronale multi-niveaux permettant aux modèles de langage de retenir des informations sur des séquences extrêmement longues, dépassant 2 millions de tokens, tout en améliorant significativement la performance sur les tâches de type "aiguille dans une botte de foin".',
    citation: 'Diallo et al., "Mémoire neuronale multi-niveaux: Rétention d\'information à long terme dans les modèles de langage," ICLR 2024',
    tags: ['Mémoire neuronale', 'Séquences longues', 'Modèles de langage'],
    href: '/research/papers/neural-memory'
  },
  {
    id: 'ssm-2024',
    title: 'Attentions et SSM linéaires: Analyse comparative pour le traitement séquentiel',
    authors: ['M. Chen', 'A. Diallo', 'T. Yamada'],
    conference: 'ACL 2024',
    abstract: 'Cette étude compare l\'efficacité des mécanismes d\'attention classiques avec les remplacements efficaces utilisant des Structured State Space Models (SSM) comme Mamba, démontrant des gains significatifs de performance et d\'efficacité computationnelle pour les séquences longues.',
    citation: 'Chen et al., "Attentions et SSM linéaires: Analyse comparative pour le traitement séquentiel," ACL 2024',
    tags: ['SSM', 'Attention', 'Efficacité computationnelle'],
    href: '/research/papers/ssm-linear'
  },
  {
    id: 'routing-2024',
    title: 'Routage adaptatif dans les architectures multi-experts: Vers une spécialisation dynamique',
    authors: ['S. Kumar', 'L. Dupont', 'A. Diallo'],
    conference: 'ICML 2024',
    abstract: 'Cet article présente une nouvelle approche de routage adaptatif permettant une sélection dynamique des sous-modules experts en fonction du type de tâche et de la modalité d\'entrée, améliorant significativement la qualité des prédictions tout en réduisant le coût computationnel.',
    citation: 'Kumar et al., "Routage adaptatif dans les architectures multi-experts: Vers une spécialisation dynamique," ICML 2024',
    tags: ['Routage adaptatif', 'Mixture-of-experts', 'Efficacité énergétique'],
    href: '/research/papers/routing'
  }
];

// Collaborations
const collaborations = [
  {
    id: 'stanford-ai',
    name: 'Stanford AI Lab',
    logo: '🎓',
    description: 'Collaboration sur les mécanismes d\'attention optimisés et les modèles d\'état d\'espace structuré (SSM)',
    href: '/research/collaborations/stanford'
  },
  {
    id: 'mit-csail',
    name: 'MIT CSAIL',
    logo: '🔬',
    description: 'Recherche conjointe sur les architectures de mémoire neuronale multi-niveaux pour le traitement de séquences ultra-longues',
    href: '/research/collaborations/mit'
  },
  {
    id: 'berkeley',
    name: 'UC Berkeley BAIR',
    logo: '🧪',
    description: 'Travaux sur les encodeurs modulaires spécialisés pour différentes modalités et leur intégration dans un noyau latent commun',
    href: '/research/collaborations/berkeley'
  },
  {
    id: 'inria',
    name: 'INRIA Paris',
    logo: '🇫🇷',
    description: 'Partenariat sur les méthodes de routage adaptatif et les architectures mixture-of-experts optimisées',
    href: '/research/collaborations/inria'
  }
];

// Recherches en cours
const ongoingResearch = [
  {
    id: 'test-time-learning',
    title: 'Apprentissage en temps réel (Test-time training)',
    description: 'Développement de techniques permettant aux modèles d\'affiner leurs réponses en temps réel pendant l\'inférence, améliorant la précision sur des tâches spécifiques sans fine-tuning complet.',
    icon: BrainCircuit,
    colorClass: 'bg-primary/10 text-primary'
  },
  {
    id: 'cross-modal-transfer',
    title: 'Transfert inter-modal',
    description: 'Recherche sur les mécanismes permettant de transférer efficacement des connaissances entre différentes modalités (texte, image, audio) au sein de l\'architecture universelle.',
    icon: Network,
    colorClass: 'bg-blue-500/10 text-blue-500'
  },
  {
    id: 'memory-hierarchies',
    title: 'Hiérarchies mémoire avancées',
    description: 'Exploration de nouvelles architectures de mémoire neuronale avec multiple niveaux de persistance et mécanismes d\'accès différentiels.',
    icon: Layers,
    colorClass: 'bg-amber-500/10 text-amber-500'
  },
  {
    id: 'computational-efficiency',
    title: 'Efficacité computationnelle',
    description: 'Optimisation des mécanismes d\'attention et SSM pour réduire davantage le coût de calcul tout en maintenant ou améliorant les performances.',
    icon: Braces,
    colorClass: 'bg-green-500/10 text-green-500'
  },
  {
    id: 'continual-learning',
    title: 'Apprentissage continu',
    description: 'Développement de méthodes permettant aux modèles de continuer à apprendre de nouvelles connaissances sans oublier les précédentes (combat de l\'oubli catastrophique).',
    icon: LineChart,
    colorClass: 'bg-purple-500/10 text-purple-500'
  },
  {
    id: 'multi-agent-systems',
    title: 'Systèmes multi-agents',
    description: 'Recherche sur la coordination de multiples instances spécialisées de l\'architecture universelle pour résoudre des problèmes complexes collaborativement.',
    icon: Users2,
    colorClass: 'bg-red-500/10 text-red-500'
  }
];

const ResearchPage = () => {
  return (
    <div className="flex flex-col">
      <main>
        {/* Hero section */}
        <section className="py-24 bg-gradient-to-b from-background via-background to-muted/10 relative overflow-hidden">
          <FloatingParticles count={10} />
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
                  <FlaskConical className="w-4 h-4 mr-2" />
                  Recherche & Innovation
                </div>
                <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                  Recherche en IA
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">
                  Nous nous intéressons à la recherche fondamentale en intelligence artificielle. Aucune publication n'est encore disponible pour le moment.
                </p>
                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                  <Button size="lg" asChild>
                    <Link to="/contact">
                      Nous contacter
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </motion.div>

              {/* Neural Network Visual */}
              <motion.div
                className="hidden md:block"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-primary/20">
                  <img
                    src="/images/hero-ai-brain.png"
                    alt="Recherche en Intelligence Artificielle"
                    className="w-full h-auto rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent rounded-2xl" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Innovations section */}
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
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Domaines d'intérêt</h2>
              <p className="text-muted-foreground text-lg">
                Voici les domaines de recherche en IA qui nous intéressent et que nous suivons de près dans la littérature scientifique.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
              {/* Innovation 1 */}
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
                    <Network className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Mécanismes d'attention</h3>
                  <p className="text-muted-foreground">
                    Les mécanismes d'attention et leurs alternatives efficaces comme les SSM (Structured State Space Models) pour traiter de longues séquences.
                  </p>
                </div>
              </motion.div>

              {/* Innovation 2 */}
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
                    <Layers className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Systèmes de mémoire</h3>
                  <p className="text-muted-foreground">
                    Les systèmes de mémoire pour permettre aux modèles de retenir des informations sur de longues séquences et contextes.
                  </p>
                </div>
              </motion.div>

              {/* Innovation 3 */}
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
                    <BrainCircuit className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Architectures multimodales</h3>
                  <p className="text-muted-foreground">
                    Les architectures capables de traiter et combiner plusieurs types de données (texte, image, audio, vidéo) de manière unifiée.
                  </p>
                </div>
              </motion.div>

              {/* Innovation 4 */}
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
                    <Users2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Mixture-of-Experts</h3>
                  <p className="text-muted-foreground">
                    Les architectures mixture-of-experts et les mécanismes de routage adaptatif pour optimiser l'utilisation des ressources computationnelles.
                  </p>
                </div>
              </motion.div>

              {/* Innovation 5 */}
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
                    <LineChart className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Apprentissage adaptatif</h3>
                  <p className="text-muted-foreground">
                    Les techniques d'apprentissage permettant aux modèles de s'adapter dynamiquement pendant l'inférence ou l'interaction.
                  </p>
                </div>
              </motion.div>

              {/* Innovation 6 */}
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
                    <Braces className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Efficacité computationnelle</h3>
                  <p className="text-muted-foreground">
                    Les approches pour optimiser l'utilisation des ressources et réduire le coût computationnel des modèles d'IA.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Recherches en cours */}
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
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Thématiques de recherche</h2>
              <p className="text-muted-foreground text-lg">
                Voici les thématiques de recherche en IA qui nous intéressent et que nous aimerions explorer à l'avenir.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ongoingResearch.map((research, i) => {
                const IconComponent = research.icon;
                return (
                  <motion.div
                    key={research.id}
                    variants={fadeInUp}
                    initial="initial"
                    whileInView="animate"
                    transition={{ ...transitionProps, delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="group"
                  >
                    <div className="h-full p-6 rounded-xl bg-background/80 backdrop-blur-sm border hover:shadow-lg transition-all duration-300">
                      <div className={`w-12 h-12 rounded-lg ${research.colorClass} flex items-center justify-center mb-4`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">{research.title}</h3>
                      <p className="text-muted-foreground mb-4">
                        {research.description}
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
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Passionné par la recherche en IA ?</h2>
              <p className="text-muted-foreground mb-8">
                Nous sommes une jeune entreprise qui s'intéresse à la recherche en intelligence artificielle. Contactez-nous pour en savoir plus.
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
                    À propos de nous
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ResearchPage;
