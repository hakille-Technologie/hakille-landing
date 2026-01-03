import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { 
  ArrowRight, 
  Brain, 
  Code, 
  Users, 
  BarChart, 
  Database, 
  Globe, 
  PenTool, 
  Search, 
  BookOpen, 
  Briefcase
} from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 }
};

const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 }
};

// Job openings data
const jobOpenings = [
  {
    id: "ai-researcher",
    title: "Chercheur en IA",
    department: "Recherche",
    location: "Paris, France",
    type: "Temps plein",
    description: "Contribuez à l'avancement de notre architecture universelle d'IA avec noyau latent partagé et mémoire neuronale multi-niveaux.",
    requirements: [
      "Doctorat en IA, ML, ou domaine connexe",
      "Expérience avec les modèles Transformer et SSM linéaires (Mamba)",
      "Publications dans des conférences de premier plan (NeurIPS, ICML, ICLR)",
      "Compétences en programmation Python et PyTorch"
    ],
    icon: Brain,
    colorClass: "bg-primary/10 text-primary"
  },
  {
    id: "ml-engineer",
    title: "Ingénieur ML",
    department: "Ingénierie",
    location: "Paris, France",
    type: "Temps plein",
    description: "Développez et optimisez nos modèles basés sur notre architecture universelle pour les déployer dans des environnements de production.",
    requirements: [
      "Maîtrise/Master en informatique ou domaine connexe",
      "3+ ans d'expérience dans l'ingénierie ML",
      "Familiarité avec les architectures d'attention et de mémoire",
      "Expérience avec les cadres de ML distribué"
    ],
    icon: Code,
    colorClass: "bg-blue-500/10 text-blue-500"
  },
  {
    id: "data-scientist",
    title: "Data Scientist",
    department: "Données",
    location: "Palo Alto, USA (Remote)",
    type: "Temps plein",
    description: "Analysez et préparez les données pour entraîner nos modèles d'IA multi-modaux avec noyau latent universel.",
    requirements: [
      "Diplôme en statistiques, mathématiques ou informatique",
      "Expérience avec les ensembles de données multi-modaux",
      "Maîtrise des techniques de prétraitement pour le texte, les images et l'audio",
      "Familiarité avec les techniques d'augmentation de données"
    ],
    icon: Database,
    colorClass: "bg-green-500/10 text-green-500"
  },
  {
    id: "product-manager",
    title: "Chef de Produit IA",
    department: "Produit",
    location: "Paris, France",
    type: "Temps plein",
    description: "Définissez la vision et la stratégie pour nos produits basés sur notre architecture universelle d'IA.",
    requirements: [
      "5+ ans d'expérience en gestion de produits ML/IA",
      "Compréhension des technologies d'IA avancées",
      "Excellentes compétences en communication et storytelling",
      "Expérience dans la définition de feuilles de route produit"
    ],
    icon: BarChart,
    colorClass: "bg-amber-500/10 text-amber-500"
  },
  {
    id: "ux-designer",
    title: "Designer UX/UI",
    department: "Design",
    location: "Paris, France / Remote",
    type: "Temps plein",
    description: "Créez des interfaces utilisateur intuitives pour nos applications d'IA basées sur notre architecture universelle.",
    requirements: [
      "Portfolio solide démontrant une expertise en UX/UI",
      "Expérience dans la conception d'interfaces pour produits technologiques complexes",
      "Maîtrise des outils de conception (Figma, Adobe XD)",
      "Connaissance des principes d'accessibilité et d'expérience utilisateur"
    ],
    icon: PenTool,
    colorClass: "bg-purple-500/10 text-purple-500"
  },
  {
    id: "research-intern",
    title: "Stagiaire Recherche",
    department: "Recherche",
    location: "Paris, France",
    type: "Stage",
    description: "Rejoignez notre équipe de recherche pour explorer les innovations dans le domaine des architectures mémoire neuronale multi-niveaux.",
    requirements: [
      "Étudiant en Master/Doctorat en ML, IA, ou informatique",
      "Solides connaissances en mathématiques et probabilités",
      "Expérience avec PyTorch ou TensorFlow",
      "Intérêt pour les architectures d'IA de pointe et les SSM linéaires"
    ],
    icon: BookOpen,
    colorClass: "bg-red-500/10 text-red-500"
  }
];

// Benefits data
const benefits = [
  {
    title: "Travaillez sur la frontière de l'IA",
    description: "Contribuez à une architecture universelle d'IA révolutionnaire avec noyau latent et mémoire neuronale multi-niveaux.",
    icon: Brain
  },
  {
    title: "Environnement de recherche stimulant",
    description: "Collaborez avec des chercheurs de premier plan sur des problèmes fondamentaux pour faire avancer l'état de l'art en IA.",
    icon: BookOpen
  },
  {
    title: "Équipe internationale",
    description: "Rejoignez une équipe diverse et talentueuse provenant des meilleurs laboratoires de recherche et entreprises technologiques.",
    icon: Globe
  },
  {
    title: "Croissance professionnelle",
    description: "Développez vos compétences grâce à des formations continues, conférences et opportunités de publication.",
    icon: BarChart
  },
  {
    title: "Impact significatif",
    description: "Vos contributions aideront à façonner l'avenir de l'intelligence artificielle et ses applications.",
    icon: Briefcase
  },
  {
    title: "Équilibre travail-vie personnelle",
    description: "Nous valorisons le bien-être avec des horaires flexibles et une politique de travail à distance adaptable.",
    icon: Users
  }
];

const CareersPage = () => {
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
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                  Carrières chez Hakille
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Rejoignez-nous pour construire l'avenir de l'intelligence artificielle universelle et travailler avec notre architecture révolutionnaire.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Button size="lg" asChild>
                    <a href="#openings">
                      Voir les postes ouverts
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                  <Button variant="outline" size="lg" asChild>
                    <Link to="/contact">
                      Contactez-nous
                    </Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Our mission section */}
          <section className="py-16 bg-muted/5">
            <div className="container px-4 mx-auto">
              <div className="grid md:grid-cols-2 gap-16 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <div className="inline-flex items-center justify-center rounded-full bg-primary/10 text-primary px-4 py-1 mb-4">
                    <Users className="w-4 h-4 mr-2" />
                    Notre mission
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">Façonner l'avenir de l'IA universelle</h2>
                  <p className="text-lg text-muted-foreground mb-6">
                    Chez Hakille, nous développons une architecture d'intelligence artificielle universelle révolutionnaire qui intègre :
                  </p>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-start">
                      <div className="mr-3 mt-1 text-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </div>
                      <span>Un noyau latent universel partagé pour toutes les modalités</span>
                    </li>
                    <li className="flex items-start">
                      <div className="mr-3 mt-1 text-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </div>
                      <span>Une mémoire neuronale multi-niveaux pour un contexte extrêmement long</span>
                    </li>
                    <li className="flex items-start">
                      <div className="mr-3 mt-1 text-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </div>
                      <span>Des SSM linéaires (comme Mamba) pour une efficacité computationnelle</span>
                    </li>
                    <li className="flex items-start">
                      <div className="mr-3 mt-1 text-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </div>
                      <span>Un routage adaptatif pour spécialiser le traitement des modalités</span>
                    </li>
                  </ul>
                  <p className="text-lg text-muted-foreground mb-6">
                    Notre équipe s'engage à repousser les limites de ce que l'IA peut accomplir, en travaillant sur des problèmes fondamentaux de traitement multi-modal et d'apprentissage continu.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="aspect-square rounded-lg relative overflow-hidden bg-gradient-to-br from-primary/5 to-blue-500/5 border shadow-md">
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                      <div className="grid grid-cols-2 gap-4 w-full max-w-md">
                        <div className="aspect-square bg-background/80 backdrop-blur-sm rounded-lg border p-4 flex flex-col items-center justify-center text-center hover:shadow-md transition-all">
                          <Brain className="h-8 w-8 mb-3 text-primary" />
                          <h3 className="text-sm font-medium">Recherche de pointe</h3>
                        </div>
                        <div className="aspect-square bg-background/80 backdrop-blur-sm rounded-lg border p-4 flex flex-col items-center justify-center text-center hover:shadow-md transition-all">
                          <Code className="h-8 w-8 mb-3 text-blue-500" />
                          <h3 className="text-sm font-medium">Ingénierie IA</h3>
                        </div>
                        <div className="aspect-square bg-background/80 backdrop-blur-sm rounded-lg border p-4 flex flex-col items-center justify-center text-center hover:shadow-md transition-all">
                          <Database className="h-8 w-8 mb-3 text-green-500" />
                          <h3 className="text-sm font-medium">Science des données</h3>
                        </div>
                        <div className="aspect-square bg-background/80 backdrop-blur-sm rounded-lg border p-4 flex flex-col items-center justify-center text-center hover:shadow-md transition-all">
                          <PenTool className="h-8 w-8 mb-3 text-purple-500" />
                          <h3 className="text-sm font-medium">Design produit</h3>
                        </div>
                      </div>
                      <div className="mt-8 text-center">
                        <p className="text-sm text-muted-foreground max-w-xs">
                          Notre équipe interdisciplinaire travaille ensemble pour réaliser notre vision d'une IA universelle.
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Benefits section */}
          <section className="py-16 bg-gradient-to-b from-muted/5 via-background to-primary/5">
            <div className="container px-4 mx-auto">
              <motion.div
                className="text-center max-w-3xl mx-auto mb-16"
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Pourquoi nous rejoindre</h2>
                <p className="text-muted-foreground text-lg">
                  Travailler chez Hakille, c'est avoir l'opportunité d'impact direct sur l'avenir de l'IA tout en bénéficiant d'un environnement stimulant et bienveillant.
                </p>
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
                {benefits.map((benefit, i) => {
                  const IconComponent = benefit.icon;
                  return (
                    <motion.div
                      key={i}
                      variants={fadeInUp}
                      initial="initial"
                      whileInView="animate"
                      transition={{ duration: 0.6, delay: i * 0.1 }}
                      viewport={{ once: true }}
                      className="group"
                    >
                      <div className="h-full p-6 rounded-xl bg-background/80 backdrop-blur-sm border hover:shadow-lg transition-all duration-300">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                        <p className="text-muted-foreground">
                          {benefit.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Job openings section */}
          <section id="openings" className="py-16 bg-muted/5 scroll-mt-20">
            <div className="container px-4 mx-auto">
              <motion.div
                className="max-w-3xl mx-auto mb-16"
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="text-center">
                  <div className="inline-flex items-center justify-center rounded-full bg-primary/10 text-primary px-4 py-1 mb-4">
                    <Briefcase className="w-4 h-4 mr-2" />
                    Postes ouverts
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">Rejoignez notre équipe</h2>
                  <p className="text-muted-foreground text-lg mb-8">
                    Explorez nos opportunités actuelles et trouvez le rôle qui correspond à vos compétences et aspirations.
                  </p>
                </div>
                
                <div className="relative">
                  <div className="flex items-center bg-background/80 backdrop-blur-sm rounded-lg border px-4 py-2 mb-8">
                    <Search className="w-5 h-5 text-muted-foreground mr-2" />
                    <input 
                      type="text" 
                      placeholder="Rechercher par titre, compétence ou lieu..."
                      className="flex-1 bg-transparent border-none focus:outline-none text-sm"
                    />
                  </div>
                </div>
              </motion.div>

              <div className="space-y-6">
                {jobOpenings.map((job, i) => {
                  const IconComponent = job.icon;
                  return (
                    <motion.div
                      key={job.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div className="bg-background/80 backdrop-blur-sm border rounded-xl p-6 hover:shadow-md transition-all">
                        <div className="md:flex items-start justify-between">
                          <div className="flex gap-4">
                            <div className={`w-12 h-12 rounded-lg ${job.colorClass} flex items-center justify-center shrink-0`}>
                              <IconComponent className="w-6 h-6" />
                            </div>
                            <div>
                              <h3 className="text-xl font-semibold mb-1">{job.title}</h3>
                              <div className="flex flex-wrap gap-x-4 gap-y-2 mb-4">
                                <span className="text-sm text-muted-foreground">
                                  {job.department}
                                </span>
                                <span className="text-sm text-muted-foreground">
                                  {job.location}
                                </span>
                                <span className="text-sm text-muted-foreground">
                                  {job.type}
                                </span>
                              </div>
                              <p className="text-muted-foreground mb-4">
                                {job.description}
                              </p>
                              <div className="space-y-2 mb-4">
                                <h4 className="font-medium">Compétences requises:</h4>
                                <ul className="space-y-1 text-sm">
                                  {job.requirements.map((req, i) => (
                                    <li key={i} className="flex items-start">
                                      <div className="mr-2 mt-1 text-primary">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check">
                                          <polyline points="20 6 9 17 4 12"></polyline>
                                        </svg>
                                      </div>
                                      {req}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                          <div className="mt-4 md:mt-0 md:ml-4">
                            <Button>
                              Postuler maintenant
                              <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-12 text-center">
                <p className="text-muted-foreground mb-6">
                  Vous ne trouvez pas le poste qui vous convient ? Envoyez-nous une candidature spontanée !
                </p>
                <Button variant="outline" asChild>
                  <Link to="/contact">
                    Candidature spontanée
                  </Link>
                </Button>
              </div>
            </div>
          </section>

          {/* Testimonials section */}
          <section className="py-24 bg-gradient-to-b from-background via-muted/5 to-primary/5">
            <div className="container px-4 mx-auto">
              <motion.div
                className="text-center max-w-3xl mx-auto mb-16"
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Ce que dit notre équipe</h2>
                <p className="text-muted-foreground text-lg">
                  Découvrez l'expérience de ceux qui contribuent chaque jour à notre vision d'une IA universelle.
                </p>
              </motion.div>

              <div className="grid md:grid-cols-3 gap-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className="bg-background/80 backdrop-blur-sm border rounded-xl p-6 shadow-sm"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-800 font-medium">SL</div>
                    <div>
                      <h3 className="font-medium">Sophie Laurent</h3>
                      <p className="text-sm text-muted-foreground">Chercheuse Senior en IA</p>
                    </div>
                  </div>
                  <blockquote className="text-muted-foreground italic mb-4">
                    "Travailler à l'intersection des SSM linéaires et de la mémoire neuronale est passionnant. Chez Hakille, j'ai la liberté d'explorer des idées novatrices et les ressources pour les concrétiser."
                  </blockquote>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="bg-background/80 backdrop-blur-sm border rounded-xl p-6 shadow-sm"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 font-medium">TD</div>
                    <div>
                      <h3 className="font-medium">Thomas Dubois</h3>
                      <p className="text-sm text-muted-foreground">Ingénieur ML Principal</p>
                    </div>
                  </div>
                  <blockquote className="text-muted-foreground italic mb-4">
                    "Notre architecture universelle avec noyau latent partagé change la donne. J'apprécie de pouvoir collaborer avec des experts de différents domaines pour construire quelque chose de véritablement révolutionnaire."
                  </blockquote>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="bg-background/80 backdrop-blur-sm border rounded-xl p-6 shadow-sm"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-800 font-medium">AK</div>
                    <div>
                      <h3 className="font-medium">Aisha Khan</h3>
                      <p className="text-sm text-muted-foreground">Designer UX Senior</p>
                    </div>
                  </div>
                  <blockquote className="text-muted-foreground italic mb-4">
                    "Rendre notre technologie d'IA universelle accessible est un défi passionnant. J'apprécie que Hakille valorise autant le design que la recherche technique."
                  </blockquote>
                </motion.div>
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
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">Prêt à relever le défi ?</h2>
                  <p className="text-muted-foreground text-lg mb-8">
                    Rejoignez notre équipe et contribuez à façonner l'avenir de l'intelligence artificielle universelle.
                  </p>
                  <div className="flex flex-wrap justify-center gap-4">
                    <Button size="lg" asChild>
                      <a href="#openings">
                        Voir les postes ouverts
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                    <Button variant="outline" size="lg" asChild>
                      <Link to="/contact">
                        Nous contacter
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

export default CareersPage;
