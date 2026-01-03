import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function ModelsGuide() {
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
        <h1>Understanding Models</h1>
        
        <h2>What is a Model?</h2>
        <p>
          In AI Model Builder, a model is a mathematical representation of a real-world process.
          Models are trained on data to learn patterns and make predictions.
        </p>

        <h2>Model Types</h2>
        <h3>Classification Models</h3>
        <pre><code>{`const model = await builder.createModel({
  type: 'classification',
  architecture: 'resnet50',
  classes: ['cat', 'dog', 'bird']
});`}</code></pre>

        <h3>Regression Models</h3>
        <pre><code>{`const model = await builder.createModel({
  type: 'regression',
  architecture: 'linear',
  features: ['price', 'size', 'location']
});`}</code></pre>

        <h2>Model Lifecycle</h2>
        <ol>
          <li>Creation - Define model architecture and parameters</li>
          <li>Training - Feed data to teach the model</li>
          <li>Validation - Test model performance</li>
          <li>Deployment - Use model in production</li>
          <li>Monitoring - Track model performance</li>
        </ol>

        <h2>Best Practices</h2>
        <ul>
          <li>Always validate your model with test data</li>
          <li>Monitor model performance in production</li>
          <li>Regularly retrain models with new data</li>
          <li>Version control your model configurations</li>
        </ul>

        <h2>Next Steps</h2>
        <ul>
          <li>Learn about <Link to="/docs/core-concepts/datasets">Dataset Management</Link></li>
          <li>Explore <Link to="/docs/core-concepts/training">Training Options</Link></li>
          <li>See <Link to="/docs/advanced/custom-models">Custom Model Development</Link></li>
        </ul>
      </motion.div>
    </div>
  );
} 