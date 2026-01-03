import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const fadeInUp = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 }
};

const TermsOfService = () => {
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
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Conditions d'utilisation</h1>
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
                Bienvenue sur la plateforme Hakille ("nous", "notre", "nos"). Ces Conditions d'utilisation régissent votre accès et utilisation de notre site web, services, applications et outils d'intelligence artificielle (collectivement, les "Services").
              </p>
              <p>
                Veuillez lire attentivement ces Conditions. En accédant ou en utilisant nos Services, vous acceptez d'être lié par ces Conditions. Si vous n'acceptez pas ces Conditions, vous ne devez pas accéder ou utiliser nos Services.
              </p>
            </motion.section>

            <motion.section 
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              className="mb-10"
            >
              <h2 className="text-2xl font-semibold mb-4">2. Utilisation de nos Services</h2>
              <h3 className="text-xl font-medium mb-3">2.1 Éligibilité</h3>
              <p>
                Pour utiliser nos Services, vous devez être âgé d'au moins 18 ans, ou avoir l'âge légal de la majorité dans votre juridiction, selon ce qui est le plus élevé. Si vous utilisez nos Services au nom d'une entreprise ou d'une entité, vous déclarez que vous avez l'autorité nécessaire pour lier cette entreprise ou entité à ces Conditions.
              </p>
              
              <h3 className="text-xl font-medium mb-3 mt-6">2.2 Compte utilisateur</h3>
              <p>
                Certains de nos Services peuvent nécessiter la création d'un compte. Vous êtes responsable de maintenir la confidentialité de vos informations de connexion et de toutes les activités qui se produisent sous votre compte. Vous acceptez de nous informer immédiatement de toute utilisation non autorisée de votre compte.
              </p>

              <h3 className="text-xl font-medium mb-3 mt-6">2.3 Usage acceptable</h3>
              <p>
                Vous acceptez de ne pas utiliser nos Services pour:
              </p>
              <ul className="list-disc pl-6 mt-2 mb-4">
                <li>Violer les lois applicables ou réglementations;</li>
                <li>Violer les droits de propriété intellectuelle, la vie privée, ou d'autres droits;</li>
                <li>Transmettre des contenus illégaux, nuisibles, menaçants, abusifs, diffamatoires, vulgaires ou autrement répréhensibles;</li>
                <li>Perturber, endommager ou accéder sans autorisation à nos systèmes ou réseaux;</li>
                <li>Utiliser nos modèles d'IA à des fins malveillantes ou pour créer des contenus préjudiciables.</li>
              </ul>
            </motion.section>

            <motion.section 
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              className="mb-10"
            >
              <h2 className="text-2xl font-semibold mb-4">3. Propriété intellectuelle</h2>
              
              <h3 className="text-xl font-medium mb-3">3.1 Nos droits</h3>
              <p>
                Tous les droits, titres et intérêts dans et sur les Services, y compris tous les droits de propriété intellectuelle, sont et demeureront la propriété exclusive d'Hakille et de ses concédants. Nos Services sont protégés par les lois sur le droit d'auteur, les marques et autres lois de la France et d'autres pays.
              </p>
              
              <h3 className="text-xl font-medium mb-3 mt-6">3.2 Licence limitée</h3>
              <p>
                Sous réserve de votre respect continu de ces Conditions, nous vous accordons une licence limitée, non exclusive, non transférable et révocable pour accéder et utiliser nos Services pour vos propres fins personnelles ou professionnelles.
              </p>

              <h3 className="text-xl font-medium mb-3 mt-6">3.3 Votre contenu</h3>
              <p>
                Vous conservez tous les droits sur le contenu que vous soumettez, publiez ou affichez sur ou via nos Services. En soumettant du contenu à Hakille, vous nous accordez une licence mondiale, non exclusive, libre de redevance pour utiliser, copier, modifier, créer des œuvres dérivées, distribuer et afficher ce contenu dans le cadre de nos Services et de leur promotion.
              </p>
              <p>
                Cette licence inclut le droit d'utiliser votre contenu pour améliorer nos modèles d'IA avec architecture universelle et mémoire neuronale multi-niveaux. Si vous souhaitez exclure votre contenu de l'entraînement de nos modèles, veuillez consulter notre Politique de confidentialité pour les options disponibles.
              </p>
            </motion.section>

            <motion.section 
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              className="mb-10"
            >
              <h2 className="text-2xl font-semibold mb-4">4. Utilisation des modèles d'IA</h2>
              <p>
                Hakille développe et offre l'accès à plusieurs modèles d'IA avancés, notamment:
              </p>
              <ul className="list-disc pl-6 mt-2 mb-4">
                <li>Hakille Foundation (2025): Architecture universelle avec mémoire neuronale multi-niveaux</li>
                <li>Hakille Vision Pro (2026): Traitement multi-modal texte, image, audio et vidéo</li>
                <li>Hakille Reasoning (2027): Plateforme avancée de raisonnement causal et planification</li>
              </ul>
              
              <h3 className="text-xl font-medium mb-3">4.1 Limitations de responsabilité des modèles</h3>
              <p>
                Nos modèles d'IA sont conçus pour fournir des informations et des assistances utiles, mais ils peuvent parfois générer des résultats inexacts, incomplets ou inappropriés. Vous êtes responsable d'évaluer de manière critique les sorties de nos modèles et de ne pas vous y fier exclusivement pour des décisions importantes.
              </p>
              
              <h3 className="text-xl font-medium mb-3 mt-6">4.2 Usage responsable</h3>
              <p>
                Vous vous engagez à utiliser nos technologies d'IA de manière responsable et éthique, conformément à notre approche progressive et mesurée pour développer l'intelligence artificielle générale.
              </p>
            </motion.section>

            <motion.section 
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              className="mb-10"
            >
              <h2 className="text-2xl font-semibold mb-4">5. Limitation de responsabilité</h2>
              <p>
                Dans la mesure maximale permise par la loi applicable, Hakille et ses dirigeants, employés, partenaires et agents ne seront pas responsables des dommages indirects, accessoires, spéciaux, consécutifs ou punitifs, y compris, sans limitation, la perte de profits, de données, d'utilisation, de bonne volonté ou d'autres pertes intangibles résultant de:
              </p>
              <ul className="list-disc pl-6 mt-2 mb-4">
                <li>Votre accès ou utilisation ou incapacité à accéder ou à utiliser les Services;</li>
                <li>Tout comportement ou contenu d'un tiers sur les Services;</li>
                <li>Tout contenu obtenu à partir des Services; et</li>
                <li>Accès non autorisé, utilisation ou altération de vos transmissions ou contenus.</li>
              </ul>
            </motion.section>

            <motion.section 
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              className="mb-10"
            >
              <h2 className="text-2xl font-semibold mb-4">6. Indemnisation</h2>
              <p>
                Vous acceptez de défendre, indemniser et tenir Hakille indemne de toute réclamation, dommage, obligation, perte, responsabilité, coût ou dette, et dépense (y compris, mais sans s'y limiter, les honoraires d'avocat) découlant de: (i) votre utilisation et accès aux Services; (ii) votre violation de ces Conditions; (iii) votre violation de tout droit d'un tiers, y compris sans limitation tout droit d'auteur, de propriété ou de confidentialité; ou (iv) toute allégation selon laquelle l'un de vos contenus a causé des dommages à un tiers.
              </p>
            </motion.section>

            <motion.section 
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              className="mb-10"
            >
              <h2 className="text-2xl font-semibold mb-4">7. Modification des conditions</h2>
              <p>
                Nous pouvons modifier ces Conditions à tout moment à notre seule discrétion. Si nous le faisons, nous vous fournirons un préavis raisonnable conformément aux lois applicables. En continuant à accéder ou à utiliser nos Services après l'entrée en vigueur des modifications, vous acceptez d'être lié par les Conditions révisées.
              </p>
            </motion.section>

            <motion.section 
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              className="mb-10"
            >
              <h2 className="text-2xl font-semibold mb-4">8. Résiliation</h2>
              <p>
                Nous pouvons résilier ou suspendre votre accès à tout ou partie de nos Services immédiatement, sans préavis ni responsabilité, pour quelque raison que ce soit, y compris, sans limitation, si vous enfreignez ces Conditions. Vous pouvez demander la suppression de votre compte à tout moment en nous contactant.
              </p>
              <p>
                Toutes les dispositions des Conditions qui, par leur nature, devraient survivre à la résiliation, survivront à la résiliation, y compris, sans limitation, les dispositions relatives à la propriété, les exclusions de garantie, l'indemnisation et les limitations de responsabilité.
              </p>
            </motion.section>

            <motion.section 
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              className="mb-10"
            >
              <h2 className="text-2xl font-semibold mb-4">9. Contact</h2>
              <p>
                Si vous avez des questions concernant ces Conditions, veuillez nous contacter à:
              </p>
              <p>
                <strong>Hakille SAS</strong><br />
                20 Rue de l'Innovation<br />
                75001 Paris, France<br />
                Email: legal@hakille.fr
              </p>
            </motion.section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TermsOfService;
