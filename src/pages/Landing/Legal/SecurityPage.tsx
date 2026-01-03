import { ArrowLeft, Lock, Shield, Database, Server, Globe, AlertTriangle, CheckCircle, Users, Eye, FileCode } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const fadeInUp = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 }
};

const SecurityPage = () => {
  // Date de dernière mise à jour
  const lastUpdated = '3 janvier 2026';

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 pt-24 pb-16">
        <div className="container max-w-4xl mx-auto px-4">
          <Button 
            variant="ghost" 
            size="sm" 
            className="mb-6" 
            asChild
          >
            <Link to="/" className="flex items-center text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour à l'accueil
            </Link>
          </Button>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Sécurité</h1>
            <p className="text-muted-foreground mb-8">Dernière mise à jour: {lastUpdated}</p>
          </motion.div>

          <div className="prose prose-slate dark:prose-invert max-w-none">
            <motion.section
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              className="mb-10"
            >
              <h2 className="text-2xl font-semibold mb-4 flex items-center">
                <Shield className="mr-2 h-5 w-5 text-primary" />
                Notre engagement envers la sécurité
              </h2>
              <p>
                Chez Hakille, nous sommes une jeune entreprise qui place la sécurité au cœur de notre démarche dès le départ. Bien que nous soyons en phase de développement et que nous n'ayons pas encore de produits ou services disponibles publiquement, nous croyons fermement que la sécurité doit être intégrée dès la conception, et non ajoutée après coup.
              </p>
              <p>
                Cette page décrit nos principes de sécurité, notre approche et nos engagements pour l'avenir de Hakille.
              </p>
            </motion.section>

            <motion.section
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              className="mb-10"
            >
              <h2 className="text-2xl font-semibold mb-4 flex items-center">
                <Lock className="mr-2 h-5 w-5 text-primary" />
                Principes de sécurité
              </h2>
              <p className="mb-6">
                Nos principes de sécurité guideront le développement de tous nos futurs produits et services :
              </p>
              <div className="grid gap-6 mt-6">
                <div className="bg-muted/30 p-5 rounded-lg border border-border">
                  <h3 className="text-xl font-medium mb-3 flex items-center">
                    <Server className="mr-2 h-5 w-5 text-blue-500" />
                    Sécurité dès la conception (Security by Design)
                  </h3>
                  <p className="mb-3">
                    Nous intégrons la sécurité dès les premières étapes de conception, et non comme une réflexion après coup :
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Analyse des menaces potentielles avant le développement</li>
                    <li>Architecture pensée pour minimiser les surfaces d'attaque</li>
                    <li>Principe du moindre privilège appliqué systématiquement</li>
                    <li>Revues de sécurité à chaque étape du développement</li>
                  </ul>
                </div>

                <div className="bg-muted/30 p-5 rounded-lg border border-border">
                  <h3 className="text-xl font-medium mb-3 flex items-center">
                    <Eye className="mr-2 h-5 w-5 text-green-500" />
                    Transparence et responsabilité
                  </h3>
                  <p className="mb-3">
                    Nous croyons en une approche transparente de la sécurité :
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Communication claire sur nos pratiques de sécurité</li>
                    <li>Divulgation responsable des incidents de sécurité si nécessaire</li>
                    <li>Documentation accessible sur nos mesures de protection</li>
                    <li>Engagement à répondre rapidement aux préoccupations de sécurité</li>
                  </ul>
                </div>

                <div className="bg-muted/30 p-5 rounded-lg border border-border">
                  <h3 className="text-xl font-medium mb-3 flex items-center">
                    <FileCode className="mr-2 h-5 w-5 text-amber-500" />
                    Protection des données personnelles
                  </h3>
                  <p className="mb-3">
                    Le respect de la vie privée est fondamental dans notre approche :
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Minimisation de la collecte de données (uniquement ce qui est nécessaire)</li>
                    <li>Chiffrement des données sensibles au repos et en transit</li>
                    <li>Contrôle utilisateur sur leurs propres données</li>
                    <li>Conformité avec les réglementations en vigueur (RGPD, etc.)</li>
                  </ul>
                </div>
              </div>
            </motion.section>

            <motion.section
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              className="mb-10"
            >
              <h2 className="text-2xl font-semibold mb-4 flex items-center">
                <Database className="mr-2 h-5 w-5 text-primary" />
                Mesures techniques envisagées
              </h2>
              <p>
                Lorsque nous développerons nos produits et services, nous prévoyons d'implémenter les mesures de sécurité suivantes :
              </p>
              <div className="mt-6 space-y-4">
                <div className="flex items-start">
                  <div className="mt-1">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  </div>
                  <div>
                    <h3 className="font-medium">Chiffrement des données</h3>
                    <p className="text-muted-foreground">
                      Utilisation de standards de chiffrement modernes (AES-256) pour protéger les données au repos et TLS 1.3 pour les données en transit.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="mt-1">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  </div>
                  <div>
                    <h3 className="font-medium">Authentification forte</h3>
                    <p className="text-muted-foreground">
                      Authentification multi-facteurs (MFA) pour tous les accès administratifs et mise en place de politiques de mots de passe robustes.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="mt-1">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  </div>
                  <div>
                    <h3 className="font-medium">Journalisation et surveillance</h3>
                    <p className="text-muted-foreground">
                      Logs détaillés des accès et activités pour détecter rapidement les comportements suspects et faciliter les audits de sécurité.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="mt-1">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  </div>
                  <div>
                    <h3 className="font-medium">Mises à jour régulières</h3>
                    <p className="text-muted-foreground">
                      Application rapide des correctifs de sécurité et maintien à jour de toutes les dépendances pour minimiser les vulnérabilités.
                    </p>
                  </div>
                </div>
              </div>
            </motion.section>

            <motion.section
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              className="mb-10"
            >
              <h2 className="text-2xl font-semibold mb-4 flex items-center">
                <Globe className="mr-2 h-5 w-5 text-primary" />
                Conformité RGPD
              </h2>
              <p className="mb-6">
                Basés en France, nous nous engageons à respecter le Règlement Général sur la Protection des Données (RGPD) :
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-muted/30 p-5 rounded-lg border border-border">
                  <h3 className="font-medium mb-2">Droits des utilisateurs</h3>
                  <p className="text-sm text-muted-foreground">
                    Droit d'accès, de rectification, de suppression et à la portabilité de vos données personnelles.
                  </p>
                </div>

                <div className="bg-muted/30 p-5 rounded-lg border border-border">
                  <h3 className="font-medium mb-2">Transparence</h3>
                  <p className="text-sm text-muted-foreground">
                    Information claire sur la collecte, l'utilisation et le stockage de vos données personnelles.
                  </p>
                </div>

                <div className="bg-muted/30 p-5 rounded-lg border border-border">
                  <h3 className="font-medium mb-2">Minimisation des données</h3>
                  <p className="text-sm text-muted-foreground">
                    Collecte uniquement des données strictement nécessaires pour fournir nos services.
                  </p>
                </div>

                <div className="bg-muted/30 p-5 rounded-lg border border-border">
                  <h3 className="font-medium mb-2">Sécurité renforcée</h3>
                  <p className="text-sm text-muted-foreground">
                    Mesures techniques et organisationnelles pour protéger vos données contre les accès non autorisés.
                  </p>
                </div>
              </div>
            </motion.section>

            <motion.section
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              className="mb-10"
            >
              <h2 className="text-2xl font-semibold mb-4 flex items-center">
                <AlertTriangle className="mr-2 h-5 w-5 text-primary" />
                Notre démarche d'amélioration continue
              </h2>
              <p className="mb-6">
                En tant que jeune entreprise, nous nous engageons à améliorer constamment nos pratiques de sécurité :
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-muted/30 p-5 rounded-lg border border-border">
                  <h3 className="font-medium mb-2">Veille technologique</h3>
                  <p className="text-sm text-muted-foreground">
                    Surveillance des meilleures pratiques et des nouvelles menaces pour adapter nos mesures de sécurité en conséquence.
                  </p>
                </div>

                <div className="bg-muted/30 p-5 rounded-lg border border-border">
                  <h3 className="font-medium mb-2">Formation continue</h3>
                  <p className="text-sm text-muted-foreground">
                    Notre équipe se forme régulièrement aux enjeux de sécurité et aux nouvelles méthodologies de protection.
                  </p>
                </div>

                <div className="bg-muted/30 p-5 rounded-lg border border-border">
                  <h3 className="font-medium mb-2">Tests et audits</h3>
                  <p className="text-sm text-muted-foreground">
                    Nous prévoyons de réaliser des audits de sécurité réguliers lorsque nos produits seront développés.
                  </p>
                </div>

                <div className="bg-muted/30 p-5 rounded-lg border border-border">
                  <h3 className="font-medium mb-2">Écoute de la communauté</h3>
                  <p className="text-sm text-muted-foreground">
                    Ouverture aux retours de la communauté pour identifier et corriger les potentielles vulnérabilités.
                  </p>
                </div>
              </div>
            </motion.section>

            <motion.section
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              className="mb-10"
            >
              <h2 className="text-2xl font-semibold mb-4 flex items-center">
                <Users className="mr-2 h-5 w-5 text-primary" />
                Bonnes pratiques pour les utilisateurs
              </h2>
              <p className="mb-6">
                Lorsque nos services seront disponibles, nous recommanderons à nos utilisateurs de suivre ces bonnes pratiques :
              </p>

              <div className="bg-primary/5 border border-primary/20 rounded-lg p-5">
                <ul className="list-disc pl-6 text-sm space-y-2">
                  <li>Utiliser des mots de passe forts et uniques pour chaque service</li>
                  <li>Activer l'authentification à deux facteurs (2FA) lorsque disponible</li>
                  <li>Ne jamais partager vos identifiants avec des tiers</li>
                  <li>Vérifier régulièrement l'activité de votre compte</li>
                  <li>Maintenir vos appareils à jour avec les derniers correctifs de sécurité</li>
                  <li>Être vigilant face aux tentatives de phishing et d'hameçonnage</li>
                  <li>Utiliser des connexions sécurisées (HTTPS) pour accéder à nos services</li>
                </ul>
              </div>
            </motion.section>

            <motion.section
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              className="mb-10"
            >
              <h2 className="text-2xl font-semibold mb-4">Signaler un problème de sécurité</h2>
              <p>
                Même si nous sommes une jeune entreprise sans produits publics pour le moment, nous prenons toute préoccupation de sécurité au sérieux. Si vous découvrez une vulnérabilité sur notre site web ou dans nos communications, veuillez nous la signaler de manière responsable.
              </p>
              <p className="mt-4">
                Contactez notre équipe à : <a href="mailto:security@hakille.com" className="text-primary hover:underline font-medium">security@hakille.com</a>
              </p>
              <p className="mt-4 text-sm text-muted-foreground">
                Nous nous engageons à répondre rapidement à toute alerte de sécurité et à travailler avec vous pour résoudre les problèmes identifiés.
              </p>
            </motion.section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SecurityPage;
