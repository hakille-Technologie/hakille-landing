import { motion } from 'framer-motion';
import { LandingLayout } from '@/pages/Landing/Layout';
import { TemplatesSection } from '@/pages/Landing/components/landing/templates-section';

export default function TemplatesPage() {
  return (
    <LandingLayout>
      <div className="container mx-auto px-4 py-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h1 className="text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/50">
            Model Templates
          </h1>
          <p className="text-xl text-muted-foreground">
            Get started quickly with our pre-built model templates
          </p>
        </motion.div>

        {/* Templates Grid */}
        <TemplatesSection />
      </div>
    </LandingLayout>
  );
}
