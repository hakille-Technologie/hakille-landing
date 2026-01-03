import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// Composants de page
import { Stats } from '@/pages/Landing/components/landing/Stats';
import { Testimonials } from '@/pages/Landing/components/landing/Testimonials';
import { Footer } from '@/pages/Landing/components/landing/Footer';
import { HeroSection } from '@/pages/Landing/components/landing/hero-section';

// Composants UI
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

// Icônes
import { 
  Brain, 
  Zap, 
  LineChart, 
  Shield, 
  Code2, 
  Users, 
  Sparkles, 
  ArrowRight, 
  Check, 
  Play, 
  Database, 
  BarChart3, 
  Settings, 
  LightbulbIcon, 
  ExternalLink,
  Cpu,
  ChevronDown,
  PanelRight,
  Star,
} from 'lucide-react';

// Animations
const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 }
};

const fadeInLeft = {
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0 }
};

const fadeInRight = {
  initial: { opacity: 0, x: -40 },
  animate: { opacity: 1, x: 0 }
};

const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 }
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

export function LandingPage() {
  return (
    <>
      <main className="flex-1 overflow-auto">
        <ScrollArea className='h-[calc(100vh-50px)]'>
        {/* Hero Section */}
        <HeroSection />
        
        {/* Features Section */}
        <section className="py-24 bg-gradient-to-b from-background to-muted/10">
          <div className="container mx-auto px-4">
            <motion.div 
              className="text-center max-w-3xl mx-auto mb-16"
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              transition={transitionProps}
              viewport={{ once: true }}
            >
              <Badge variant="outline" className="px-4 py-1.5 border-primary/30 bg-primary/5 text-primary mb-5">
                <Sparkles className="w-4 h-4 mr-2" />
                Fonctionnalités avancées
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Une plateforme complète pour l'IA</h2>
              <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
                Notre plateforme fournit tous les outils nécessaires pour construire, entraîner et déployer des modèles d'IA de manière simple et intuitive
              </p>
            </motion.div>

            <div className="mb-20">
              <Tabs defaultValue="models" className="w-full">
                <div className="flex justify-center mb-8">
                  <TabsList className="grid grid-cols-3 w-full max-w-md bg-background/80 backdrop-blur border rounded-lg p-1">
                    <TabsTrigger value="models" className="rounded-md data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                      <Brain className="w-4 h-4 mr-2" />
                      Modèles
                    </TabsTrigger>
                    <TabsTrigger value="datasets" className="rounded-md data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                      <Database className="w-4 h-4 mr-2" />
                      Datasets
                    </TabsTrigger>
                    <TabsTrigger value="analytics" className="rounded-md data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                      <BarChart3 className="w-4 h-4 mr-2" />
                      Analytics
                    </TabsTrigger>
                  </TabsList>
                </div>

                <TabsContent value="models" className="mt-0">
                  <div className="mb-8">
                    {/* Section avec tags défilants horizontalement */}
                    <div className="rounded-md border bg-muted/30 p-4">
                      <ScrollArea className="w-full" orientation="horizontal" scrollHideDelay={100}>
                        <div className="flex items-center gap-3 whitespace-nowrap pb-2 pr-4">
                          <Badge variant="outline" className="bg-blue-500/10 text-blue-500 border-blue-200 rounded-full px-3 h-7 shrink-0">
                            Tous les modèles
                          </Badge>
                          {[
                            { name: "Vision", color: "bg-violet-500/10 text-violet-500 border-violet-200" },
                            { name: "NLP", color: "bg-green-500/10 text-green-500 border-green-200" },
                            { name: "Classification", color: "bg-rose-500/10 text-rose-500 border-rose-200" },
                            { name: "Régression", color: "bg-amber-500/10 text-amber-500 border-amber-200" },
                            { name: "Time Series", color: "bg-cyan-500/10 text-cyan-500 border-cyan-200" },
                            { name: "Segmentation", color: "bg-indigo-500/10 text-indigo-500 border-indigo-200" },
                            { name: "Renforcement", color: "bg-pink-500/10 text-pink-500 border-pink-200" },
                            { name: "Transfer Learning", color: "bg-orange-500/10 text-orange-500 border-orange-200" },
                            { name: "Clustering", color: "bg-purple-500/10 text-purple-500 border-purple-200" },
                            { name: "Recommandation", color: "bg-yellow-500/10 text-yellow-500 border-yellow-200" },
                            { name: "Object Detection", color: "bg-blue-500/10 text-blue-500 border-blue-200" },
                            { name: "Embeddings", color: "bg-teal-500/10 text-teal-500 border-teal-200" },
                          ].map((category) => (
                            <Badge 
                              key={category.name} 
                              variant="outline" 
                              className={`${category.color} rounded-full px-3 h-7 shrink-0`}
                            >
                              {category.name}
                            </Badge>
                          ))}
                        </div>
                      </ScrollArea>
                      <div className="pt-2">
                        <p className="text-sm text-muted-foreground">
                          Explorez notre catalogue de modèles préentraînés et personnalisables pour tous types de problèmes de machine learning.
                        </p>
                      </div>
                    </div>
                    
                    {/* Exemple de ScrollArea verticale avec liste de modèles populaires */}
                    <div className="mt-4 rounded-md border bg-muted/30 p-4">
                      <h3 className="text-lg font-medium mb-3">Modèles populaires</h3>
                      <ScrollArea className="h-[150px] rounded-md">
                        <div className="space-y-2 pr-4">
                          {[
                            { name: "ResNet-50", type: "Vision", usage: "14.5k", color: "bg-violet-500/10 text-violet-500" },
                            { name: "BERT Base", type: "NLP", usage: "12.7k", color: "bg-green-500/10 text-green-500" },
                            { name: "YOLOv5", type: "Object Detection", usage: "10.3k", color: "bg-blue-500/10 text-blue-500" },
                            { name: "XGBoost Classifier", type: "Classification", usage: "8.9k", color: "bg-rose-500/10 text-rose-500" },
                            { name: "LSTM Sequence", type: "Time Series", usage: "7.2k", color: "bg-cyan-500/10 text-cyan-500" },
                            { name: "GPT-2 Small", type: "NLP", usage: "6.8k", color: "bg-green-500/10 text-green-500" },
                            { name: "U-Net", type: "Segmentation", usage: "5.4k", color: "bg-indigo-500/10 text-indigo-500" },
                            { name: "RandomForest", type: "Classification", usage: "4.9k", color: "bg-rose-500/10 text-rose-500" },
                            { name: "DeepLabv3", type: "Segmentation", usage: "3.8k", color: "bg-indigo-500/10 text-indigo-500" },
                          ].map((model, i) => (
                            <div key={i} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted transition-colors cursor-pointer">
                              <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-md ${model.color} flex items-center justify-center`}>
                                  <Brain className="w-4 h-4" />
                                </div>
                                <div>
                                  <p className="font-medium">{model.name}</p>
                                  <p className="text-xs text-muted-foreground">{model.type}</p>
                                </div>
                              </div>
                              <Badge variant="outline" className="bg-background/50">
                                {model.usage} utilisateurs
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </ScrollArea>
                    </div>
                  </div>
                  
                  <motion.div 
                    className="grid md:grid-cols-3 gap-6"
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                  >
                    {[
                      {
                        title: "Créateur de modèles intuitif",
                        description: "Interface drag-and-drop pour construire des modèles sans coder",
                        icon: Brain,
                        color: "bg-blue-500/10 text-blue-500",
                        badge: "Populaire"
                      },
                      {
                        title: "Entraînement automatisé",
                        description: "Optimisez vos modèles avec nos outils ML automatisés",
                        icon: Zap,
                        color: "bg-amber-500/10 text-amber-500"
                      },
                      {
                        title: "Hyperparamètres intelligents",
                        description: "Optimisation autonome des paramètres pour des performances maximales",
                        icon: Settings,
                        color: "bg-violet-500/10 text-violet-500"
                      },
                      {
                        title: "Déploiement en un clic",
                        description: "Mettez vos modèles en production en quelques minutes seulement",
                        icon: Play,
                        color: "bg-green-500/10 text-green-500",
                        badge: "Nouveau"
                      },
                      {
                        title: "Versionnement avancé",
                        description: "Suivez et comparez les différentes versions de vos modèles",
                        icon: Code2,
                        color: "bg-rose-500/10 text-rose-500"
                      },
                      {
                        title: "Monitoring continu",
                        description: "Surveillez les performances et détectez les dérives en temps réel",
                        icon: LineChart,
                        color: "bg-cyan-500/10 text-cyan-500"
                      }
                    ].map((feature, i) => (
                      <motion.div
                        key={feature.title}
                        variants={fadeInUp}
                        transition={transitionProps}
                        className="group"
                      >
                        <Card className="relative h-full overflow-hidden border bg-background/60 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                          <CardHeader className="pb-0">
                            <div className="flex justify-between items-start">
                              <div className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                                <feature.icon className="w-6 h-6" />
                              </div>
                              {feature.badge && (
                                <Badge variant="outline" className={feature.badge === "Nouveau" ? "bg-green-500/10 text-green-500 border-green-200" : "bg-amber-500/10 text-amber-500 border-amber-200"}>
                                  {feature.badge}
                                </Badge>
                              )}
                            </div>
                          </CardHeader>
                          <CardContent className="pt-4">
                            <CardTitle className="text-xl mb-2">{feature.title}</CardTitle>
                            <CardDescription className="text-muted-foreground">
                              {feature.description}
                            </CardDescription>
                          </CardContent>
                          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary/40 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </Card>
                      </motion.div>
                    ))}
                  </motion.div>
                </TabsContent>

                <TabsContent value="datasets" className="mt-0">
                  <motion.div 
                    className="grid md:grid-cols-3 gap-6"
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                  >
                    {[
                      {
                        title: "Import multi-source",
                        description: "Importez des données depuis des fichiers, URLs ou bases de données",
                        icon: Database,
                        color: "bg-blue-500/10 text-blue-500"
                      },
                      {
                        title: "Prétraitement automatique",
                        description: "Nettoyage et normalisation automatique de vos données",
                        icon: Zap,
                        color: "bg-amber-500/10 text-amber-500"
                      },
                      {
                        title: "Étiquetage collaboratif",
                        description: "Créez et gérez des projets d'étiquetage avec votre équipe",
                        icon: Users,
                        color: "bg-indigo-500/10 text-indigo-500"
                      },
                      {
                        title: "Augmentation de données",
                        description: "Enrichissez vos datasets avec des techniques d'augmentation",
                        icon: LightbulbIcon,
                        color: "bg-orange-500/10 text-orange-500"
                      },
                      {
                        title: "Analyse de qualité",
                        description: "Évaluez la qualité et la cohérence de vos données",
                        icon: BarChart3,
                        color: "bg-green-500/10 text-green-500"
                      },
                      {
                        title: "Versionnement",
                        description: "Gérez les versions de vos datasets et suivez leur évolution",
                        icon: Code2,
                        color: "bg-purple-500/10 text-purple-500"
                      }
                    ].map((feature, i) => (
                      <motion.div
                        key={feature.title}
                        variants={fadeInUp}
                        transition={transitionProps}
                        className="group"
                      >
                        <Card className="relative h-full overflow-hidden border bg-background/60 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                          <CardContent className="p-6">
                            <div className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                              <feature.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                            <p className="text-muted-foreground">{feature.description}</p>
                          </CardContent>
                          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary/40 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </Card>
                      </motion.div>
                    ))}
                  </motion.div>
                </TabsContent>

                <TabsContent value="analytics" className="mt-0">
                  <motion.div 
                    className="grid md:grid-cols-3 gap-6"
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                  >
                    {[
                      {
                        title: "Tableaux de bord en temps réel",
                        description: "Visualisez les performances de vos modèles en temps réel",
                        icon: BarChart3,
                        color: "bg-blue-500/10 text-blue-500"
                      },
                      {
                        title: "Métriques avancées",
                        description: "Suivez précision, rappel, F1-score et métriques personnalisées",
                        icon: LineChart,
                        color: "bg-green-500/10 text-green-500"
                      },
                      {
                        title: "Détection des anomalies",
                        description: "Identifiez automatiquement les comportements anormaux",
                        icon: Shield,
                        color: "bg-red-500/10 text-red-500"
                      },
                      {
                        title: "Rapports automatiques",
                        description: "Générez et partagez des rapports de performance détaillés",
                        icon: ExternalLink,
                        color: "bg-indigo-500/10 text-indigo-500"
                      },
                      {
                        title: "Analyse comparative",
                        description: "Comparez les performances de différents modèles côte à côte",
                        icon: Cpu,
                        color: "bg-violet-500/10 text-violet-500"
                      },
                      {
                        title: "Alertes personnalisées",
                        description: "Créez des alertes sur les métriques importantes pour votre équipe",
                        icon: Sparkles,
                        color: "bg-amber-500/10 text-amber-500"
                      }
                    ].map((feature, i) => (
                      <motion.div
                        key={feature.title}
                        variants={fadeInUp}
                        transition={transitionProps}
                        className="group"
                      >
                        <Card className="relative h-full overflow-hidden border bg-background/60 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                          <CardContent className="p-6">
                            <div className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                              <feature.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                            <p className="text-muted-foreground">{feature.description}</p>
                          </CardContent>
                          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary/40 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </Card>
                      </motion.div>
                    ))}
                  </motion.div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>

        {/* Demo Section */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div 
                className="space-y-6"
                variants={fadeInRight}
                initial="initial"
                whileInView="animate"
                transition={transitionProps}
                viewport={{ once: true }}
              >
                <Badge variant="outline" className="px-4 py-1.5 border-primary/30 bg-primary/5 text-primary">
                  Interface intuitive
                </Badge>
                <h2 className="text-4xl font-bold leading-tight">Construisez des modèles d'IA sans écrire de code</h2>
                <p className="text-lg text-muted-foreground">
                  Notre interface visuelle permet de créer des modèles complexes par simple glisser-déposer. Définissez l'architecture, configurez les hyperparamètres et lancez l'entraînement en quelques clics seulement.
                </p>
                
                <ul className="space-y-3">
                  {[
                    "Interface drag-and-drop intuitive",
                    "Visualisation en temps réel des performances",
                    "Déploiement en un clic vers production",
                    "Collaboration en temps réel avec votre équipe"
                  ].map((item, i) => (
                    <motion.li 
                      key={i}
                      className="flex items-start gap-3"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * i, duration: 0.5 }}
                      viewport={{ once: true }}
                    >
                      <div className="h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center mt-0.5">
                        <Check className="h-3.5 w-3.5" />
                      </div>
                      <span className="text-muted-foreground">{item}</span>
                    </motion.li>
                  ))}
                </ul>
                
                <div className="pt-4">
                  <Button size="lg" className="mr-4" asChild>
                    <Link to="/dashboard">
                      Essayer maintenant
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" asChild>
                    <Link to="/docs">
                      Voir la documentation
                    </Link>
                  </Button>
                </div>
              </motion.div>
              
              <motion.div
                className="relative rounded-xl overflow-hidden shadow-2xl border border-border"
                variants={fadeInLeft}
                initial="initial"
                whileInView="animate"
                transition={transitionProps}
                viewport={{ once: true }}
              >
                {/* Placeholder pour une image ou une vidéo de démonstration */}
                <div className="aspect-[16/10] bg-gradient-to-tr from-muted/80 via-background to-background relative flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-grid-white/10 bg-[size:20px_20px] opacity-20"></div>
                  <div className="relative p-8 text-center">
                    <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary mb-8">
                      <Play className="h-10 w-10" />
                    </div>
                    <h3 className="text-2xl font-semibold mb-2">Voir la démo</h3>
                    <p className="text-muted-foreground mb-4">Découvrez notre plateforme en action</p>
                    <Button variant="outline" size="sm">Lancer la vidéo</Button>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <motion.div 
              className="text-center max-w-3xl mx-auto mb-16"
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              transition={transitionProps}
              viewport={{ once: true }}
            >
              <Badge variant="outline" className="px-4 py-1.5 border-primary/30 bg-primary/5 text-primary mb-5">
                Processus simple
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Créez des modèles d'IA en minutes</h2>
              <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
                Démarrez rapidement avec notre plateforme intuitive
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-12 relative">
              <div className="hidden md:block absolute top-1/2 left-1/4 right-1/4 h-1 bg-gradient-to-r from-primary/5 via-primary/70 to-primary/5 -translate-y-1/2" />
              
              {[
                {
                  step: "1",
                  title: "Choisissez votre modèle",
                  description: "Sélectionnez parmi nos templates préfabriqués ou partez de zéro",
                  icon: Brain,
                  color: "bg-blue-500/10 text-blue-500"
                },
                {
                  step: "2",
                  title: "Entraînez & optimisez",
                  description: "Entraînez votre modèle avec nos outils d'optimisation automatisés",
                  icon: Zap,
                  color: "bg-amber-500/10 text-amber-500"
                },
                {
                  step: "3",
                  title: "Déployez & évoluez",
                  description: "Mettez votre modèle en production et faites-le évoluer selon vos besoins",
                  icon: LineChart,
                  color: "bg-green-500/10 text-green-500"
                }
              ].map((step, i) => (
                <motion.div
                  key={step.title}
                  variants={fadeInUp}
                  initial="initial"
                  whileInView="animate"
                  transition={{
                    ...transitionProps,
                    delay: i * 0.2
                  }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <Card className="border bg-card/30 backdrop-blur-sm hover:shadow-lg transition-all duration-300 overflow-hidden">
                    <CardContent className="p-8 text-center relative z-10">
                      <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xl font-bold mx-auto mb-6">
                        {step.step}
                      </div>
                      <div className={`w-16 h-16 rounded-full ${step.color} flex items-center justify-center mx-auto mb-4`}>
                        <step.icon className="w-8 h-8" />
                      </div>
                      <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                      <p className="text-muted-foreground">{step.description}</p>
                    </CardContent>
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary/40 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground relative overflow-hidden">
          {/* Effets visuels de fond */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_70%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(0,0,0,0.1),transparent_70%)]" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <div className="absolute inset-0 bg-grid-white/[0.03] pointer-events-none" />
          
          {/* Points lumineux animés */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-white/5 rounded-full blur-3xl" />
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12 max-w-6xl mx-auto">
              {/* Contenu principal */}
              <motion.div 
                className="text-left lg:max-w-2xl"
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                transition={transitionProps}
                viewport={{ once: true }}
              >
                <Badge variant="outline" className="px-4 py-1.5 border-white/30 bg-white/10 text-white mb-6 backdrop-blur-sm">
                  Accélérez vos projets IA
                </Badge>
                <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  <span className="block">Transformez vos données</span>
                  <span className="block">en intelligence artificielle</span>
                </h2>
                <p className="text-primary-foreground/90 text-lg mb-10 max-w-xl">
                  Notre plateforme intégrée vous permet de gérer vos datasets, entraîner vos modèles et déployer vos solutions en production. Gagnez en efficacité à chaque étape.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="bg-white text-primary hover:bg-white/90 font-medium px-8 py-6 h-auto text-base shadow-lg shadow-black/10"
                    asChild
                  >
                    <Link to="/signup">
                      Démarrer gratuitement
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/40 text-white hover:bg-white/10 hover:border-white font-medium px-8 py-6 h-auto text-base backdrop-blur-sm"
                    asChild
                  >
                    <Link to="/demo">Voir la démo</Link>
                  </Button>
                </div>
                
                {/* Statistiques */}
                <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-6 border-t border-white/10 pt-8">
                  {[
                    { value: '15K+', label: 'Datasets gérés' },
                    { value: '3M+', label: 'Modèles entraînés' },
                    { value: '99.9%', label: 'Disponibilité' },
                  ].map((stat, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.5 + (i * 0.1) }}
                      viewport={{ once: true }}
                    >
                      <div className="text-2xl font-bold text-white">{stat.value}</div>
                      <div className="text-sm text-white/70">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
              
              {/* Image ou illustration */}
              <motion.div
                className="relative lg:flex-1 w-full max-w-md"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
              >
                <div className="aspect-square bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 shadow-2xl relative overflow-hidden">
                  {/* Ici on pourrait mettre une vraie image/illustration plutôt que des placeholders */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-foreground/5 to-transparent opacity-30" />
                  <div className="relative h-full flex flex-col justify-between">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <div className="text-xl font-bold mb-1">Dashboard IA</div>
                        <div className="text-sm text-white/70">Visualisez vos performances</div>
                      </div>
                      <Badge className="bg-green-500/20 text-green-300 border-green-500/30">Live</Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      {[...Array(4)].map((_, i) => (
                        <div key={i} className="bg-white/10 h-16 rounded-lg" />
                      ))}
                    </div>
                    
                    <div className="space-y-3">
                      <div className="bg-white/10 h-8 rounded-lg w-full" />
                      <div className="bg-white/10 h-8 rounded-lg w-3/4" />
                      <div className="bg-white/10 h-8 rounded-lg w-1/2" />
                    </div>
                  </div>
                </div>
                
                {/* Effet de brillance */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary-foreground/0 via-primary-foreground/40 to-primary-foreground/0 rounded-2xl blur opacity-20 animate-pulse" />
              </motion.div>
            </div>
            
            {/* Logos d'entreprises */}
            <motion.div 
              className="mt-20 text-center"
              variants={fadeIn}
              initial="initial"
              whileInView="animate"
              transition={{
                ...transitionProps,
                delay: 0.4
              }}
              viewport={{ once: true }}
            >
              <p className="text-white/80 font-medium mb-6">Utilisé par des organisations innovantes dans le monde entier</p>
              <div className="flex justify-center gap-8 flex-wrap items-center">
                {[
                  { name: 'MedInnov', industry: 'Santé' },
                  { name: 'TechVision', industry: 'Tech' },
                  { name: 'DataFlow', industry: 'Finance' },
                  { name: 'AILabs', industry: 'Recherche' },
                  { name: 'EcoSmart', industry: 'Environnement' },
                ].map((company, i) => (
                  <motion.div
                    key={i}
                    className="flex flex-col items-center"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.5 + (i * 0.1) }}
                    viewport={{ once: true }}
                  >
                    <div className="text-white font-semibold">{company.name}</div>
                    <div className="text-xs text-white/60">{company.industry}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <Stats />
        
        {/* Testimonials Section */}
        <Testimonials />
        
        {/* Footer */}
        <Footer />
        </ScrollArea>
      </main>
    </>
  );
}
