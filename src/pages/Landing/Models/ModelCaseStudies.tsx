import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Brain, Shield, Sparkles, Zap, Code, BarChart4, Globe2, Activity, Building2, Microscope, HeartPulse, CloudLightning } from 'lucide-react';

// Animations
const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 }
};

// Animation pour les groupes d'éléments si nécessaire à l'avenir
// const staggerContainer = {
//   animate: {
//     transition: {
//       staggerChildren: 0.15
//     }
//   }
// };

const transitionProps = {
  duration: 0.6,
  ease: [0.22, 1, 0.36, 1]
};

// Cas d'études
const caseStudies = [
  {
    id: 'oceanographic-institute',
    title: 'Institut Océanographique',
    subtitle: 'Protection des espèces marines',
    description: 'Détection et suivi des espèces marines menacées grâce à l\'IA multimodale',
    longDescription: 'L\'Institut Océanographique a déployé notre modèle multimodal pour analyser simultanément des données sismiques, visuelles et acoustiques. Cette approche a révolutionné leur capacité à détecter les espèces en danger et à surveiller les écosystèmes marins en temps réel.',
    impact: 'Amélioration de 85% dans la précision de détection des espèces marines menacées, permettant des interventions de protection plus rapides et précises.',
    logo: '🏝️',
    iconBg: 'bg-blue-100',
    model: 'Hakille Multimodal',
    contact: 'Dr. Marine Lefort, Directrice de recherche',
    metrics: [
      { label: 'Augmentation de la précision', value: '85%' },
      { label: 'Espèces nouvellement identifiées', value: '17' },
      { label: 'Temps de traitement des données', value: '-64%' }
    ],
    challenges: [
      'Analyse simultanée de données hétérogènes (sismiques, visuelles, acoustiques)',
      'Nécessité de traiter des environnements difficiles avec visibilité réduite',
      'Besoins de détection en temps réel pour intervention rapide'
    ],
    solution: 'Implémentation du modèle Hakille Multimodal avec intégration de capteurs sous-marins et traitement de flux vidéo et audio en temps réel. Des modules spécialisés ont été développés pour les conditions marines spécifiques.'
  },
  {
    id: 'saint-antoine-hospital',
    title: 'CHU Saint-Antoine',
    subtitle: 'Diagnostic médical assisté',
    description: 'Amélioration du diagnostic radiologique avec IA de vision avancée',
    longDescription: 'Le CHU Saint-Antoine a intégré notre modèle de vision Hakille Vision Pro dans son flux de travail radiologique, réduisant considérablement le temps de diagnostic tout en augmentant la précision. L\'outil est devenu indispensable pour l\'équipe de radiologie.',
    impact: 'Réduction de 68% du temps nécessaire pour l\'analyse des images médicales complexes, avec une augmentation de la précision diagnostique de 37%.',
    logo: '🏥',
    iconBg: 'bg-amber-100',
    model: 'Hakille Vision Pro',
    contact: 'Prof. Thomas Mercier, Chef du département de radiologie',
    metrics: [
      { label: 'Réduction du temps d\'analyse', value: '68%' },
      { label: 'Augmentation précision diagnostique', value: '37%' },
      { label: 'Pathologies correctement identifiées', value: '98.7%' }
    ],
    challenges: [
      'Volumes importants d\'images médicales à analyser quotidiennement',
      'Nécessité d\'une précision exceptionnelle pour le diagnostic',
      'Intégration dans le workflow existant sans perturber les équipes'
    ],
    solution: 'Déploiement de Hakille Vision Pro avec fine-tuning spécifique pour l\'imagerie médicale. Mise en place d\'une interface intuitive pour les radiologues et intégration avec le système PACS de l\'hôpital.'
  },
  {
    id: 'ecosolutions',
    title: 'EcoSolutions',
    subtitle: 'Modélisation climatique',
    description: 'Prédictions climatiques précises pour orienter les actions de préservation',
    longDescription: 'EcoSolutions utilise notre architecture avec mémoire neuronale multi-niveaux pour traiter des séries temporelles climatiques massives. Cela leur permet d\'obtenir des prédictions d\'une précision inégalée pour orienter leurs actions de préservation de l\'environnement.',
    impact: '93% de précision dans les modèles prédictifs climatiques à long terme, permettant une meilleure planification des ressources et interventions.',
    logo: '🌎',
    iconBg: 'bg-green-100',
    model: 'Hakille Climate',
    contact: 'Dr. Sarah N\'Diaye, Responsable IA & Données',
    metrics: [
      { label: 'Précision prédictive', value: '93%' },
      { label: 'Horizon de prédiction', value: '10+ ans' },
      { label: 'Variables climatiques analysées', value: '240+' }
    ],
    challenges: [
      'Traitement de séries temporelles massives sur plusieurs décennies',
      'Besoin d\'analyse multi-variable avec facteurs interdépendants',
      'Nécessité de prédictions fiables à long terme (>10 ans)'
    ],
    solution: 'Utilisation du modèle Hakille Climate avec sa capacité de mémoire à long terme pour analyser les tendances sur plusieurs décennies. Intégration de data pipelines spécifiques pour les données climatiques mondiales.'
  },
  {
    id: 'global-financial',
    title: 'Global Financial Services',
    subtitle: 'Analyse de risques financiers',
    description: 'Détection avancée de fraudes et évaluation des risques financiers',
    longDescription: 'Global Financial Services a implémenté notre modèle LLM Alpha pour analyser des volumes massifs de transactions et documents financiers, permettant une détection précoce des schémas de fraude et une évaluation précise des risques de crédit.',
    impact: 'Augmentation de 76% du taux de détection des fraudes et réduction de 42% des faux positifs, générant des économies estimées à 18M€ annuellement.',
    logo: '📊',
    iconBg: 'bg-purple-100',
    model: 'Hakille LLM Alpha',
    contact: 'Jean Dupont, Directeur Sécurité Financière',
    metrics: [
      { label: 'Augmentation détection fraudes', value: '76%' },
      { label: 'Réduction faux positifs', value: '42%' },
      { label: 'Économies annuelles', value: '18M€' }
    ],
    challenges: [
      'Analyse de millions de transactions quotidiennes',
      'Nécessité d\'identifier des patterns sophistiqués de fraude',
      'Besoin de contextualiser les transactions sur de longues périodes'
    ],
    solution: 'Déploiement du modèle Hakille LLM Alpha avec sa capacité de contextualisation sur 2M+ tokens, permettant d\'analyser l\'historique complet des transactions et de détecter des schémas subtils de fraude.'
  },
  {
    id: 'technovate',
    title: 'Technovate Solutions',
    subtitle: 'Développement logiciel assisté',
    description: 'Accélération du développement et optimisation de code avec IA',
    longDescription: 'Technovate Solutions a intégré notre modèle Hakille Coder dans son processus de développement, permettant aux équipes d\'accélérer significativement la production de code, d\'automatiser les tests et d\'optimiser les performances des applications.',
    impact: 'Réduction de 47% du temps de développement et amélioration de 35% de la qualité du code, mesurée par une diminution des bugs en production.',
    logo: '💻',
    iconBg: 'bg-amber-100',
    model: 'Hakille Coder',
    contact: 'Marie Laurent, CTO',
    metrics: [
      { label: 'Réduction temps de développement', value: '47%' },
      { label: 'Amélioration qualité du code', value: '35%' },
      { label: 'Augmentation productivité', value: '52%' }
    ],
    challenges: [
      'Besoin d\'accélérer le développement sans sacrifier la qualité',
      'Maintenance d\'une base de code complexe multi-langages',
      'Automatisation des tests et revues de code'
    ],
    solution: 'Intégration de Hakille Coder dans les IDE des développeurs et dans le pipeline CI/CD. Configuration de modules spécifiques pour la génération de tests automatisés et l\'optimisation continue du code.'
  },
  {
    id: 'agrotech',
    title: 'AgroTech Innovations',
    subtitle: 'Agriculture de précision',
    description: 'Optimisation des cultures et gestion des ressources agricoles',
    longDescription: 'AgroTech Innovations utilise notre modèle de vision combiné à des données satellitaires et de capteurs au sol pour optimiser les pratiques agricoles, prédire les rendements et gérer efficacement l\'utilisation de l\'eau et des intrants.',
    impact: 'Augmentation moyenne de 28% des rendements agricoles et réduction de 35% de l\'utilisation d\'eau et de pesticides.',
    logo: '🌱',
    iconBg: 'bg-green-100',
    model: 'Hakille Vision Pro & Climate',
    contact: 'Dr. Ahmed Bennani, Responsable Innovation',
    metrics: [
      { label: 'Augmentation des rendements', value: '28%' },
      { label: 'Réduction utilisation d\'eau', value: '35%' },
      { label: 'Économies d\'intrants', value: '42%' }
    ],
    challenges: [
      'Analyse multi-échelle des cultures (du satellite au capteur de sol)',
      'Prédiction des rendements face aux variations climatiques',
      'Optimisation de l\'irrigation et des traitements'
    ],
    solution: 'Déploiement combiné de Hakille Vision Pro pour l\'analyse d\'images satellitaires et de Hakille Climate pour la modélisation des conditions de croissance. Développement d\'une interface spécifique pour les agriculteurs.'
  }
];

const ModelCaseStudies = () => {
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
                <Brain className="w-4 h-4 mr-2" />
                Études de cas
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                Nos modèles d'IA en action
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Découvrez comment nos clients utilisent nos modèles d'IA pour transformer leurs secteurs et résoudre des défis complexes.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Featured case studies */}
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
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Témoignages de nos partenaires</h2>
              <p className="text-muted-foreground text-lg">
                Des organisations à travers divers secteurs utilisent nos modèles d'IA pour innover et transformer leurs processus.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {caseStudies.slice(0, 3).map((study, i) => (
                <motion.div
                  key={study.id}
                  variants={fadeInUp}
                  initial="initial"
                  whileInView="animate"
                  transition={{ ...transitionProps, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <div className="h-full rounded-xl overflow-hidden bg-background/80 backdrop-blur-sm border shadow-md hover:shadow-lg transition-all duration-300">
                    <div className="p-8">
                      <div className="flex items-center mb-6">
                        <div className={`w-16 h-16 rounded-full ${study.iconBg} flex items-center justify-center mr-4`}>
                          <span className="text-2xl">{study.logo}</span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{study.title}</h3>
                          <p className="text-sm text-muted-foreground">{study.subtitle}</p>
                        </div>
                      </div>
                      <blockquote className="text-muted-foreground italic mb-6">
                        "{study.description}"
                      </blockquote>
                      <div className="text-sm">
                        <span className="font-medium">{study.contact.split(',')[0]}</span>
                        <span className="text-muted-foreground"> • {study.contact.split(',')[1]}</span>
                      </div>
                      <div className="mt-6 pt-6 border-t border-border">
                        <div className="flex items-center">
                          <div className="text-2xl font-bold text-primary">{study.metrics[0].value}</div>
                          <div className="ml-3 text-sm text-muted-foreground">{study.metrics[0].label}</div>
                        </div>
                      </div>
                      <div className="mt-6 pt-6 border-t border-border flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full bg-primary/10 text-primary px-2 py-0.5 text-xs">
                          {study.model}
                        </div>
                        <Button variant="ghost" size="sm" asChild>
                          <Link to={`/case-studies/${study.id}`}>
                            Détails
                            <ArrowRight className="ml-1 h-3 w-3" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Case study grid with industry icons */}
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
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Explorez par secteur</h2>
              <p className="text-muted-foreground text-lg">
                Nos modèles d'IA apportent des solutions innovantes dans une variété de domaines.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  industry: 'Santé',
                  description: 'Diagnostic assisté, découverte de médicaments, et médecine personnalisée',
                  icon: HeartPulse,
                  color: 'text-red-500',
                  bgColor: 'bg-red-500/10',
                  borderColor: 'border-red-500/20',
                  caseStudyCount: 5
                },
                {
                  industry: 'Finance',
                  description: 'Détection de fraudes, analyse de risques, et trading algorithmique',
                  icon: BarChart4,
                  color: 'text-blue-500',
                  bgColor: 'bg-blue-500/10',
                  borderColor: 'border-blue-500/20',
                  caseStudyCount: 8
                },
                {
                  industry: 'Environnement',
                  description: 'Modélisation climatique, conservation des espèces, et gestion des ressources',
                  icon: Globe2,
                  color: 'text-green-500',
                  bgColor: 'bg-green-500/10',
                  borderColor: 'border-green-500/20',
                  caseStudyCount: 7
                },
                {
                  industry: 'Technologie',
                  description: 'Développement logiciel, cybersécurité, et cloud computing',
                  icon: Code,
                  color: 'text-amber-500',
                  bgColor: 'bg-amber-500/10',
                  borderColor: 'border-amber-500/20',
                  caseStudyCount: 12
                },
                {
                  industry: 'Recherche',
                  description: 'Analyse scientifique, synthèse de documents, et découvertes avancées',
                  icon: Microscope,
                  color: 'text-purple-500',
                  bgColor: 'bg-purple-500/10',
                  borderColor: 'border-purple-500/20',
                  caseStudyCount: 9
                },
                {
                  industry: 'Énergie',
                  description: 'Optimisation de réseaux, prédiction de consommation, et énergies renouvelables',
                  icon: CloudLightning,
                  color: 'text-primary',
                  bgColor: 'bg-primary/10',
                  borderColor: 'border-primary/20',
                  caseStudyCount: 6
                }
              ].map((industry, i) => {
                const IndustryIcon = industry.icon;
                return (
                  <motion.div
                    key={industry.industry}
                    variants={fadeInUp}
                    initial="initial"
                    whileInView="animate"
                    transition={{ ...transitionProps, delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="group"
                  >
                    <Link to={`/case-studies/industry/${industry.industry.toLowerCase()}`} className="block h-full">
                      <div className={`h-full p-6 rounded-xl ${industry.bgColor} ${industry.borderColor} border hover:shadow-lg transition-all duration-300`}>
                        <div className="flex items-center mb-4">
                          <div className={`w-12 h-12 rounded-lg bg-background/80 ${industry.color} flex items-center justify-center mr-4`}>
                            <IndustryIcon className="w-6 h-6" />
                          </div>
                          <h3 className="text-xl font-semibold">{industry.industry}</h3>
                        </div>
                        <p className="text-muted-foreground mb-6">{industry.description}</p>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">{industry.caseStudyCount} études de cas</span>
                          <ArrowRight className={`w-4 h-4 ${industry.color} group-hover:translate-x-1 transition-transform`} />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* All case studies list */}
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
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Toutes nos études de cas</h2>
              <p className="text-muted-foreground text-lg">
                Découvrez l'impact concret de nos modèles d'IA à travers ces exemples détaillés.
              </p>
            </motion.div>

            <div className="space-y-6">
              {caseStudies.map((study, i) => (
                <motion.div
                  key={study.id}
                  variants={fadeInUp}
                  initial="initial"
                  whileInView="animate"
                  transition={{ ...transitionProps, delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="p-6 rounded-xl bg-background/80 backdrop-blur-sm border hover:shadow-md transition-all duration-300">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className={`w-16 h-16 rounded-full ${study.iconBg} flex items-center justify-center shrink-0`}>
                        <span className="text-2xl">{study.logo}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                          <div>
                            <h3 className="text-xl font-semibold">{study.title}</h3>
                            <p className="text-sm text-muted-foreground">{study.subtitle}</p>
                          </div>
                          <div className="inline-flex items-center rounded-full bg-primary/10 text-primary px-2 py-0.5 text-xs mt-2 md:mt-0">
                            {study.model}
                          </div>
                        </div>
                        <p className="text-muted-foreground mb-4">{study.longDescription}</p>
                        <div className="flex flex-wrap gap-4">
                          {study.metrics.map((metric, j) => (
                            <div key={j} className="shrink-0">
                              <div className="text-xl font-bold text-primary">{metric.value}</div>
                              <div className="text-xs text-muted-foreground">{metric.label}</div>
                            </div>
                          ))}
                          <div className="ml-auto">
                            <Button variant="outline" size="sm" asChild>
                              <Link to={`/case-studies/${study.id}`}>
                                Étude complète
                                <ArrowRight className="ml-2 h-4 w-4" />
                              </Link>
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-primary/5 border-y">
          <div className="container px-4 mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Prêt à transformer votre organisation avec l'IA?</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Rejoignez les organisations qui utilisent déjà nos modèles d'IA pour résoudre leurs défis les plus complexes.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button size="lg" asChild>
                    <Link to="/contact">
                      Discuter de votre projet
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" asChild>
                    <Link to="/models">
                      Explorer nos modèles
                    </Link>
                  </Button>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="hidden md:block"
              >
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { color: 'bg-primary/20', icon: Brain },
                    { color: 'bg-blue-500/20', icon: Building2 },
                    { color: 'bg-amber-500/20', icon: Shield },
                    { color: 'bg-green-500/20', icon: Globe2 },
                    { color: 'bg-purple-500/20', icon: Activity },
                    { color: 'bg-red-500/20', icon: HeartPulse },
                    { color: 'bg-teal-500/20', icon: CloudLightning },
                    { color: 'bg-orange-500/20', icon: Microscope },
                    { color: 'bg-indigo-500/20', icon: BarChart4 }
                  ].map((item, i) => {
                    const IconComponent = item.icon;
                    return (
                      <div
                        key={i}
                        className={`aspect-square rounded-lg ${item.color} flex items-center justify-center p-4`}
                      >
                        <IconComponent className="w-8 h-8" />
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ModelCaseStudies;
