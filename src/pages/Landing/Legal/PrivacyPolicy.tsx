import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const fadeInUp = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 }
};

const PrivacyPolicy = () => {
  // Date de dernière mise à jour
  const lastUpdated = '10 mai 2025';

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
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Politique de confidentialité</h1>
            <p className="text-muted-foreground mb-8">Dernière mise à jour: {lastUpdated}</p>
          </motion.div>

          <div className="prose prose-slate dark:prose-invert max-w-none">
            <motion.section 
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              className="mb-10"
            >
              <h2 className="text-2xl font-semibold mb-4">1. Introduction</h2>
              <p>
                Chez Hakille ("nous", "notre", "nos"), nous nous engageons à protéger votre vie privée et vos données personnelles. Cette politique de confidentialité explique comment nous collectons, utilisons, partageons et protégeons vos informations lorsque vous utilisez notre site web, nos applications, nos modèles d'IA et autres services (collectivement désignés comme les "Services").
              </p>
              <p>
                Nous développons les technologies d'intelligence artificielle les plus avancées, avec une architecture universelle d'IA combinant mémoire neuronale multi-niveaux et mécanismes avancés de traitement. Notre engagement envers l'innovation s'accompagne d'une responsabilité particulière concernant la protection de vos données.
              </p>
            </motion.section>

            <motion.section 
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              className="mb-10"
            >
              <h2 className="text-2xl font-semibold mb-4">2. Informations que nous collectons</h2>
              <h3 className="text-xl font-medium mb-3">2.1 Informations que vous nous fournissez</h3>
              <p>
                Nous collectons les informations que vous nous fournissez directement, notamment:
              </p>
              <ul className="list-disc pl-6 mt-2 mb-4">
                <li>Informations de compte: lorsque vous créez un compte, nous collectons votre nom, adresse e-mail, et mot de passe.</li>
                <li>Informations de profil: informations professionnelles, centres d'intérêt et préférences.</li>
                <li>Communications: lorsque vous nous contactez, nous conservons vos messages et coordonnées.</li>
                <li>Données d'utilisation: informations sur la façon dont vous utilisez nos Services, y compris les requêtes envoyées à nos modèles d'IA.</li>
                <li>Contenu utilisateur: tout contenu que vous téléchargez, générez ou partagez via nos Services.</li>
              </ul>
              
              <h3 className="text-xl font-medium mb-3 mt-6">2.2 Informations collectées automatiquement</h3>
              <p>
                Lorsque vous utilisez nos Services, nous collectons automatiquement certaines informations, notamment:
              </p>
              <ul className="list-disc pl-6 mt-2 mb-4">
                <li>Informations sur l'appareil: type d'appareil, système d'exploitation, navigateur, et paramètres.</li>
                <li>Données de connexion: adresse IP, dates et heures d'accès, pages visitées, et temps passé sur ces pages.</li>
                <li>Cookies et technologies similaires: nous utilisons des cookies et technologies similaires pour collecter des informations sur votre navigation et vos interactions.</li>
                <li>Données de performance: métriques concernant la façon dont vous interagissez avec nos modèles d'IA.</li>
              </ul>
            </motion.section>

            <motion.section 
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              className="mb-10"
            >
              <h2 className="text-2xl font-semibold mb-4">3. Utilisation de vos informations</h2>
              <p>
                Nous utilisons vos informations pour les finalités suivantes:
              </p>
              <ul className="list-disc pl-6 mt-2 mb-4">
                <li>Fournir, maintenir et améliorer nos Services.</li>
                <li>Personnaliser votre expérience et vous proposer du contenu adapté à vos intérêts.</li>
                <li>Communiquer avec vous, y compris pour vous informer des mises à jour de nos Services.</li>
                <li>Assurer la sécurité de nos Services et lutter contre les fraudes.</li>
                <li>Se conformer à nos obligations légales.</li>
              </ul>
              
              <h3 className="text-xl font-medium mb-3 mt-6">3.1 Amélioration des modèles d'IA</h3>
              <p>
                Notre architecture universelle d'IA avec mémoire neuronale multi-niveaux peut utiliser certaines de vos données pour améliorer ses capacités. Plus spécifiquement:
              </p>
              <ul className="list-disc pl-6 mt-2 mb-4">
                <li>Hakille Foundation (2025): peut utiliser vos requêtes textuelles pour améliorer son traitement du langage.</li>
                <li>Hakille Vision Pro (2026): peut utiliser le contenu multimodal que vous partagez pour améliorer la compréhension entre texte, image, audio et vidéo.</li>
                <li>Hakille Reasoning (2027): peut utiliser vos interactions pour améliorer ses capacités de raisonnement causal et de planification.</li>
              </ul>
              <p>
                Vous avez la possibilité de désactiver l'utilisation de vos données pour l'amélioration de nos modèles en modifiant vos paramètres de confidentialité dans votre compte.
              </p>
            </motion.section>

            <motion.section 
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              className="mb-10"
            >
              <h2 className="text-2xl font-semibold mb-4">4. Partage et divulgation des informations</h2>
              <p>
                Nous ne vendons pas vos informations personnelles. Nous pouvons partager vos informations dans les circonstances suivantes:
              </p>
              <ul className="list-disc pl-6 mt-2 mb-4">
                <li>Avec votre consentement: lorsque vous nous autorisez à partager des informations.</li>
                <li>Avec nos fournisseurs de services: prestataires qui nous aident à fournir nos Services.</li>
                <li>Dans le cadre d'une fusion ou acquisition: si notre entreprise est rachetée ou fusionnée.</li>
                <li>Pour des raisons légales: lorsque nous devons nous conformer à une obligation légale.</li>
                <li>Pour protéger nos droits, notre propriété ou notre sécurité, ainsi que ceux de nos utilisateurs.</li>
              </ul>
              
              <h3 className="text-xl font-medium mb-3 mt-6">4.1 Confidentialité des requêtes aux modèles d'IA</h3>
              <p>
                Nos modèles d'IA sont conçus avec une protection de la vie privée intégrée. Cela signifie que:
              </p>
              <ul className="list-disc pl-6 mt-2 mb-4">
                <li>Les requêtes sensibles sont traitées avec un niveau de sécurité élevé.</li>
                <li>Les données d'entreprise traitées par nos modèles restent confidentielles et ne sont pas utilisées pour entraîner les modèles sans consentement explicite.</li>
                <li>Vous pouvez demander la suppression des données associées à vos requêtes.</li>
              </ul>
            </motion.section>

            <motion.section 
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              className="mb-10"
            >
              <h2 className="text-2xl font-semibold mb-4">5. Sécurité des données</h2>
              <p>
                Nous mettons en œuvre des mesures de sécurité techniques et organisationnelles appropriées pour protéger vos informations contre la perte, l'utilisation abusive, l'accès non autorisé, la divulgation ou la modification.
              </p>
              <p>
                Notre architecture de mémoire neuronale multi-niveaux est conçue avec des mécanismes de sécurité intégrés qui isolent les données sensibles et appliquent des contrôles d'accès stricts.
              </p>
              <p>
                Cependant, aucune méthode de transmission sur Internet ou de stockage électronique n'est totalement sécurisée. Nous ne pouvons donc pas garantir une sécurité absolue.
              </p>
            </motion.section>

            <motion.section 
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              className="mb-10"
            >
              <h2 className="text-2xl font-semibold mb-4">6. Vos droits concernant vos données</h2>
              <p>
                Selon votre lieu de résidence, vous pouvez disposer de certains droits concernant vos informations personnelles, notamment:
              </p>
              <ul className="list-disc pl-6 mt-2 mb-4">
                <li>Droit d'accès: demander quelles informations nous détenons à votre sujet.</li>
                <li>Droit de rectification: corriger des informations inexactes.</li>
                <li>Droit à l'effacement: demander la suppression de vos données dans certaines circonstances.</li>
                <li>Droit à la limitation du traitement: restreindre la façon dont nous utilisons vos données.</li>
                <li>Droit à la portabilité des données: recevoir vos données dans un format utilisable.</li>
                <li>Droit d'opposition: vous opposer à certaines utilisations de vos données.</li>
              </ul>
              <p>
                Pour exercer ces droits, contactez-nous via notre formulaire dédié à la protection des données accessible dans les paramètres de votre compte ou en écrivant à privacy@hakille.fr.
              </p>
            </motion.section>

            <motion.section 
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              className="mb-10"
            >
              <h2 className="text-2xl font-semibold mb-4">7. Transferts internationaux de données</h2>
              <p>
                Hakille est basé en France, mais nos Services peuvent impliquer le transfert et le traitement de vos informations dans différents pays. Lorsque nous transférons des données personnelles en dehors de l'Espace Économique Européen, nous nous assurons que des garanties appropriées sont en place pour protéger vos informations.
              </p>
              <p>
                Notre infrastructure d'IA distribuée est construite pour respecter les réglementations locales sur les données et peut isoler le traitement des données pour respecter la souveraineté numérique lorsque cela est requis.
              </p>
            </motion.section>

            <motion.section 
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              className="mb-10"
            >
              <h2 className="text-2xl font-semibold mb-4">8. Conservation des données</h2>
              <p>
                Nous conservons vos informations aussi longtemps que nécessaire pour fournir nos Services et pour les finalités décrites dans cette politique de confidentialité. Nous pouvons conserver vos informations plus longtemps si cela est nécessaire pour nous conformer à nos obligations légales.
              </p>
              <p>
                Nos systèmes de mémoire neuronale sont conçus avec des mécanismes d'oubli contrôlé qui peuvent supprimer les données sensibles après des périodes définies ou sur demande.
              </p>
            </motion.section>

            <motion.section 
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              className="mb-10"
            >
              <h2 className="text-2xl font-semibold mb-4">9. Vie privée des enfants</h2>
              <p>
                Nos Services ne s'adressent pas aux personnes de moins de 18 ans et nous ne collectons pas sciemment des informations personnelles concernant des enfants. Si vous êtes parent ou tuteur et pensez que votre enfant nous a fourni des informations personnelles, veuillez nous contacter pour que nous puissions prendre les mesures appropriées.
              </p>
            </motion.section>

            <motion.section 
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              className="mb-10"
            >
              <h2 className="text-2xl font-semibold mb-4">10. Modifications de cette politique</h2>
              <p>
                Nous pouvons mettre à jour cette politique de confidentialité de temps à autre. Nous vous informerons de tout changement significatif en publiant la nouvelle politique sur cette page et en vous envoyant une notification.
              </p>
              <p>
                Nous vous encourageons à consulter régulièrement cette politique pour rester informé de la façon dont nous protégeons vos informations.
              </p>
            </motion.section>

            <motion.section 
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              className="mb-10"
            >
              <h2 className="text-2xl font-semibold mb-4">11. Nous contacter</h2>
              <p>
                Si vous avez des questions concernant cette politique de confidentialité ou nos pratiques en matière de données, veuillez nous contacter à:
              </p>
              <p>
                <strong>Hakille SAS</strong><br />
                20 Rue de l'Innovation<br />
                75001 Paris, France<br />
                Email: privacy@hakille.fr
              </p>
              <p>
                Délégué à la Protection des Données: dpo@hakille.fr
              </p>
            </motion.section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PrivacyPolicy;
