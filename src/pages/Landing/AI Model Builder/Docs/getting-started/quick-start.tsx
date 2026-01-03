import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function QuickStartGuide() {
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
        <h1>Quick Start Guide</h1>
        
        <h2>Prerequisites</h2>
        <ul>
          <li>Node.js 14 or higher</li>
          <li>npm or yarn package manager</li>
          <li>Basic understanding of React and TypeScript</li>
        </ul>

        <h2>Installation</h2>
        <pre><code>{`npm install ai-model-builder
# or
yarn add ai-model-builder`}</code></pre>

        <h2>Basic Usage</h2>
        <p>
          Here's a simple example of how to create and train a model:
        </p>

        <pre><code>{`import { ModelBuilder } from 'ai-model-builder';

const builder = new ModelBuilder();

// Create a new model
const model = await builder.createModel({
  type: 'classification',
  architecture: 'resnet50'
});

// Train the model
await model.train({
  dataset: './path/to/dataset',
  epochs: 10,
  batchSize: 32
});`}</code></pre>

        <h2>Next Steps</h2>
        <p>
          Now that you have a basic understanding of how to use AI Model Builder, you might want to:
        </p>
        <ul>
          <li>Learn about <Link to="/docs/core-concepts/models">different model architectures</Link></li>
          <li>Explore <Link to="/docs/core-concepts/datasets">dataset preparation</Link></li>
          <li>Understand <Link to="/docs/core-concepts/training">training options</Link></li>
        </ul>
      </motion.div>
    </div>
  );
}
