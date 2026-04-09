import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Home } from 'lucide-react';
import { motion } from 'framer-motion';

const NotFoundPage = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 pt-24">
            <motion.div
                className="text-center max-w-lg"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
                <div className="text-8xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/50 mb-4">
                    404
                </div>
                <h1 className="text-2xl md:text-3xl font-bold mb-4">
                    Page introuvable
                </h1>
                <p className="text-muted-foreground text-lg mb-8">
                    La page que vous recherchez n'existe pas ou a été déplacée.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                    <Button size="lg" asChild>
                        <Link to="/">
                            <Home className="mr-2 h-4 w-4" />
                            Retour à l'accueil
                        </Link>
                    </Button>
                    <Button variant="outline" size="lg" onClick={() => window.history.back()}>
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Page précédente
                    </Button>
                </div>
            </motion.div>
        </div>
    );
};

export default NotFoundPage;
