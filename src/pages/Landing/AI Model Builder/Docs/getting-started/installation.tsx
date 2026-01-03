import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function InstallationGuide() {
  return (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <div className="mb-8">
        <Link to="/docs" className="inline-flex items-center text-muted-foreground hover:text-foreground">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Documentation
        </Link>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1>Installation Guide</h1>
        
        <h2>System Requirements</h2>
        <ul>
          <li>Node.js version 14 or higher</li>
          <li>npm or yarn package manager</li>
          <li>At least 4GB of RAM</li>
          <li>Modern web browser (Chrome, Firefox, Safari, Edge)</li>
        </ul>

        <h2>Installation Steps</h2>
        
        <h3>1. Install via npm</h3>
        <pre><code>{`npm install ai-model-builder`}</code></pre>
        
        <h3>2. Install via yarn</h3>
        <pre><code>{`yarn add ai-model-builder`}</code></pre>

        <h2>Configuration</h2>
        <p>Create a configuration file in your project root:</p>
        
        <pre><code>{`// ai-model-builder.config.js
module.exports = {
  apiKey: 'your-api-key',
  modelDefaults: {
    framework: 'tensorflow',
    version: '2.0',
  },
  storage: {
    type: 'local',
    path: './models'
  }
}`}</code></pre>

        <h2>Environment Setup</h2>
        <p>Add these environment variables to your .env file:</p>
        
        <pre><code>{`AI_MODEL_BUILDER_API_KEY=your-api-key
AI_MODEL_BUILDER_ENV=development
AI_MODEL_BUILDER_DEBUG=true`}</code></pre>

        <h2>Verification</h2>
        <p>Verify your installation by running:</p>
        
        <pre><code>{`npx ai-model-builder verify`}</code></pre>

        <h2>Next Steps</h2>
        <ul>
          <li>Follow our <Link to="/docs/getting-started/quick-start">Quick Start Guide</Link></li>
          <li>Learn about <Link to="/docs/core-concepts/models">Models</Link></li>
          <li>Explore <Link to="/docs/core-concepts/datasets">Datasets</Link></li>
        </ul>
      </motion.div>
    </div>
  );
} 