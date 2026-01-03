import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Brain, CheckCircle2, Code, MessageSquare, Sparkles, Zap } from 'lucide-react';

// Animations
const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 }
};

const transitionProps = {
  duration: 0.6,
  ease: [0.22, 1, 0.36, 1]
};

// Mock model data
const modelData = {
  'llm-alpha': {
    id: 'llm-alpha',
    name: 'Hakille LLM Alpha',
    tagline: 'Modèle de langage avec mémoire neuronale multi-niveaux',
    description: 'Notre modèle de langage le plus avancé, intégrant une architecture innovante avec mémoire neuronale multi-niveaux pour un contexte ultra-long et un raisonnement amélioré.',
    icon: Brain,
    color: 'primary',
    gradient: 'from-primary/20 to-background',
    status: 'Alpha',
    features: [
      'Contexte de 2M+ tokens',
      'Mémoire neuronale multi-niveaux',
      'Mécanismes d\'attention optimisés (SSM)',
      'Routage adaptatif des experts',
      'Intégration de connaissances spécialisées',
      'Fine-tuning en temps réel'
    ],
    useCases: [
      {
        title: 'Recherche scientifique',
        description: 'Analyse d\'articles scientifiques complets et synthèse des connaissances à travers des corpus massifs.',
        icon: Sparkles
      },
      {
        title: 'Assistance juridique',
        description: 'Analyse de documents légaux complexes et recherche de précédents à travers des milliers de cas.',
        icon: CheckCircle2
      },
      {
        title: 'Dialogue contextuel',
        description: 'Conversations étendues avec mémoire persistante des interactions précédentes.',
        icon: MessageSquare
      }
    ],
    metrics: [
      {
        label: 'Contexte',
        value: '2M+',
        description: 'tokens',
        color: 'text-primary'
      },
      {
        label: 'Inférence',
        value: '5x',
        description: 'plus rapide',
        color: 'text-blue-500'
      },
      {
        label: 'Précision',
        value: '96%',
        description: 'sur benchmarks',
        color: 'text-green-500'
      },
      {
        label: 'Poids',
        value: '38B',
        description: 'paramètres',
        color: 'text-amber-500'
      }
    ],
    architecture: {
      name: 'Architecture LLM avec mémoire multi-niveaux',
      description: 'Combinaison d\'une architecture SSM optimisée avec noyau latent universel et mémoire neuronale à plusieurs niveaux',
      components: [
        {
          name: 'Mémoire à court terme',
          description: 'Attention classique pour le contexte immédiat',
          color: 'blue'
        },
        {
          name: 'Mémoire à long terme',
          description: 'Mécanisme de stockage pour les séquences ultra-longues',
          color: 'purple'
        },
        {
          name: 'Convolutions SSM',
          description: 'Mécanismes d\'attention linéaires pour un traitement séquentiel optimisé',
          color: 'amber'
        },
        {
          name: 'Routage adaptatif',
          description: 'Mixture-of-experts conditionnelle pour une utilisation optimale des ressources',
          color: 'green'
        }
      ]
    },
    benchmarks: [
      { name: 'MMLU', score: 89.7, max: 100, color: 'primary' },
      { name: 'HumanEval', score: 82.3, max: 100, color: 'blue-500' },
      { name: 'GSM8k', score: 91.4, max: 100, color: 'amber-500' },
      { name: 'NeedleinHaystack', score: 98.2, max: 100, color: 'green-500' }
    ]
  },
  'vision-pro': {
    id: 'vision-pro',
    name: 'Hakille Vision Pro',
    tagline: 'Modèle de vision avancé avec reconnaissance multi-contextes',
    description: 'Modèle de vision de pointe capable d\'analyser des images complexes dans divers contextes, y compris médical, documents, graphiques et scènes naturelles.',
    icon: Sparkles,
    color: 'blue-500',
    gradient: 'from-blue-500/20 to-background',
    status: 'Beta',
    features: [
      'Reconnaissance visuelle de précision (98.7%)',
      'OCR multilingue intégré',
      'Analyse de scènes complexes',
      'Compréhension de graphiques et tableaux',
      'Diagnostic médical assisté',
      'Détection d\'objets avancée'
    ],
    useCases: [
      {
        title: 'Imagerie médicale',
        description: 'Analyse radiologique, détection de pathologies et assistance au diagnostic.',
        icon: Brain
      },
      {
        title: 'Analyse documentaire',
        description: 'Extraction et interprétation de données depuis des documents structurés et non structurés.',
        icon: Code
      },
      {
        title: 'Inspection industrielle',
        description: 'Détection d\'anomalies et contrôle qualité dans les chaînes de production.',
        icon: CheckCircle2
      }
    ],
    metrics: [
      {
        label: 'Précision',
        value: '98.7%',
        description: 'médicale',
        color: 'text-blue-500'
      },
      {
        label: 'Résolution',
        value: '8K',
        description: 'support',
        color: 'text-primary'
      },
      {
        label: 'Langues',
        value: '95+',
        description: 'OCR',
        color: 'text-amber-500'
      },
      {
        label: 'Latence',
        value: '150ms',
        description: 'inférence',
        color: 'text-green-500'
      }
    ],
    architecture: {
      name: 'Architecture Vision NeXT',
      description: 'Vision Transformer optimisé avec attention sélective et encodeurs spécialisés par domaine',
      components: [
        {
          name: 'Vision Transformer',
          description: 'Backbone principal avec attention multi-tête optimisée',
          color: 'blue'
        },
        {
          name: 'Encodeurs spécialisés',
          description: 'Modules dédiés pour différents types d\'images (médicales, documents, etc.)',
          color: 'primary'
        },
        {
          name: 'OCR avancé',
          description: 'Reconnaissance de texte multilingue à haute précision',
          color: 'amber'
        },
        {
          name: 'Fusion multimodale',
          description: 'Intégration avec le noyau latent universel pour raisonnement visuel-textuel',
          color: 'green'
        }
      ]
    },
    benchmarks: [
      { name: 'ImageNet', score: 94.2, max: 100, color: 'blue-500' },
      { name: 'COCO', score: 89.1, max: 100, color: 'primary' },
      { name: 'DocVQA', score: 91.7, max: 100, color: 'amber-500' },
      { name: 'MedImageNet', score: 98.7, max: 100, color: 'green-500' }
    ]
  }
};

const ModelDetails = () => {
  const { modelId } = useParams();
  const [model, setModel] = useState<any>(null);

  useEffect(() => {
    // In a real app, you would fetch model data from an API
    // For now, we're using mock data
    const defaultModelId = 'llm-alpha';
    const currentModelId = modelId || defaultModelId;
    const currentModel = modelData[currentModelId as keyof typeof modelData] || modelData[defaultModelId];
    setModel(currentModel);
  }, [modelId]);

  if (!model) {
    return <div className="flex justify-center items-center min-h-screen">Chargement...</div>;
  }

  const IconComponent = model.icon;
  const colorClass = `text-${model.color}`;
  const bgColorClass = `bg-${model.color}/10`;
  const borderColorClass = `border-${model.color}/20`;
  const gradientClass = `bg-gradient-to-b ${model.gradient}`;

  return (
    <div className="flex flex-col">
      <main>
        {/* Hero section */}
        <section className={`py-24 ${gradientClass}`}>
          <div className="container px-4 mx-auto">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <motion.div
                className="md:w-1/2"
                initial="initial"
                animate="animate"
                variants={fadeInUp}
                transition={transitionProps}
              >
                <div className="inline-flex items-center justify-center rounded-full bg-primary/10 text-primary px-4 py-1 mb-4">
                  <Sparkles className="w-4 h-4 mr-2" />
                  {model.status}
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                  {model.name}
                </h1>
                <p className="text-xl text-muted-foreground mb-6">
                  {model.tagline}
                </p>
                <p className="text-lg text-muted-foreground mb-8">
                  {model.description}
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button size="lg" asChild>
                    <Link to="/docs/api">
                      Documentation API
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" asChild>
                    <Link to="/contact">
                      Demander accès
                    </Link>
                  </Button>
                </div>
              </motion.div>

              <motion.div
                className="md:w-1/2"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
              >
                <div className={`w-full h-64 md:h-80 rounded-xl ${bgColorClass} ${borderColorClass} border flex items-center justify-center shadow-lg`}>
                  <IconComponent className={`w-32 h-32 ${colorClass}`} />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features section */}
        <section className="py-20 bg-muted/5">
          <div className="container px-4 mx-auto">
            <motion.div
              className="text-center max-w-3xl mx-auto mb-16"
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              transition={transitionProps}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Fonctionnalités clés</h2>
              <p className="text-muted-foreground text-lg">
                Découvrez les capacités qui distinguent {model.name} des autres modèles.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {model.features.map((feature: string, i: number) => (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  initial="initial"
                  whileInView="animate"
                  transition={{ ...transitionProps, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="p-5 rounded-lg bg-background/80 backdrop-blur-sm border"
                >
                  <div className="flex items-center">
                    <div className={`w-8 h-8 rounded-full ${bgColorClass} flex items-center justify-center mr-3`}>
                      <CheckCircle2 className={`w-4 h-4 ${colorClass}`} />
                    </div>
                    <span className="font-medium">{feature}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Metrics section */}
        <section className="py-20 bg-gradient-to-r from-background to-primary/5">
          <div className="container px-4 mx-auto">
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={{
                initial: { opacity: 0 },
                animate: { opacity: 1, transition: { staggerChildren: 0.15 } }
              }}
            >
              {model.metrics.map((metric: any, i: number) => (
                <motion.div
                  key={metric.label}
                  className="text-center p-6"
                  variants={fadeInUp}
                  transition={{ ...transitionProps, delay: i * 0.1 }}
                >
                  <div className={`text-4xl md:text-5xl font-bold mb-2 ${metric.color}`}>{metric.value}</div>
                  <div className="text-lg font-semibold mb-2">{metric.label}</div>
                  <p className="text-sm text-muted-foreground">{metric.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Architecture section */}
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
              <h2 className="text-3xl md:text-4xl font-bold mb-6">{model.architecture.name}</h2>
              <p className="text-muted-foreground text-lg">
                {model.architecture.description}
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {model.architecture.components.map((component: any, i: number) => (
                <motion.div
                  key={component.name}
                  variants={fadeInUp}
                  initial="initial"
                  whileInView="animate"
                  transition={{ ...transitionProps, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className={`p-6 rounded-xl border bg-background/80 backdrop-blur-sm border-${component.color}-500/20`}
                >
                  <div className="flex items-center mb-4">
                    <div className={`w-10 h-10 rounded-lg bg-${component.color}-500/10 text-${component.color}-500 flex items-center justify-center mr-4`}>
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-semibold">{component.name}</h3>
                  </div>
                  <p className="text-muted-foreground">{component.description}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Button variant="outline" asChild>
                <Link to="/research/architecture">
                  En savoir plus sur notre architecture
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Benchmarks section */}
        <section className="py-20 bg-gradient-to-br from-background to-muted/10">
          <div className="container px-4 mx-auto">
            <motion.div
              className="text-center max-w-3xl mx-auto mb-16"
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              transition={transitionProps}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Performance sur les benchmarks</h2>
              <p className="text-muted-foreground text-lg">
                Comparaison du modèle {model.name} sur les principaux benchmarks de l'industrie.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {model.benchmarks.map((benchmark: any, i: number) => (
                <motion.div
                  key={benchmark.name}
                  variants={fadeInUp}
                  initial="initial"
                  whileInView="animate"
                  transition={{ ...transitionProps, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="p-6 rounded-xl bg-background/80 backdrop-blur-sm border"
                >
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-semibold">{benchmark.name}</h3>
                    <div className={`text-2xl font-bold text-${benchmark.color}`}>{benchmark.score}%</div>
                  </div>
                  <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-${benchmark.color} rounded-full`} 
                      style={{ width: `${(benchmark.score / benchmark.max) * 100}%` }}
                    ></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Use cases section */}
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
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Cas d'utilisation</h2>
              <p className="text-muted-foreground text-lg">
                Découvrez comment {model.name} peut être appliqué pour résoudre des problèmes complexes.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {model.useCases.map((useCase: any, i: number) => {
                const UseCaseIcon = useCase.icon;
                return (
                  <motion.div
                    key={useCase.title}
                    variants={fadeInUp}
                    initial="initial"
                    whileInView="animate"
                    transition={{ ...transitionProps, delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="p-6 rounded-xl bg-background/80 backdrop-blur-sm border hover:shadow-md transition-all duration-300"
                  >
                    <div className={`w-12 h-12 rounded-lg ${bgColorClass} flex items-center justify-center mb-4`}>
                      <UseCaseIcon className={`w-6 h-6 ${colorClass}`} />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{useCase.title}</h3>
                    <p className="text-muted-foreground">{useCase.description}</p>
                  </motion.div>
                );
              })}
            </div>
            
            <div className="mt-12 text-center">
              <Button size="lg" asChild>
                <Link to="/case-studies">
                  Voir tous les cas d'usage
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-primary/5 border-y">
          <div className="container px-4 mx-auto">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Prêt à intégrer {model.name} dans vos projets?</h2>
              <p className="text-muted-foreground mb-8">
                Explorez notre documentation technique ou contactez-nous pour une démonstration personnalisée.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" asChild>
                  <Link to="/contact">
                    Demander un accès
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/docs/api">
                    Documentation API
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

export default ModelDetails;
