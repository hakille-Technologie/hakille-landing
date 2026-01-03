import { motion } from 'framer-motion';
import { CommunitySection } from '@/pages/Landing/components/landing/community-section';

export default function CommunityPage() {
  return (
        <div className="container mx-auto px-4 py-24">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <h1 className="text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/50">
              Join Our Community
            </h1>
            <p className="text-xl text-muted-foreground">
              Connect with AI enthusiasts, share knowledge, and learn from experts
            </p>
          </motion.div>

          {/* Community Section */}
          <CommunitySection />
        </div>
  );
}
