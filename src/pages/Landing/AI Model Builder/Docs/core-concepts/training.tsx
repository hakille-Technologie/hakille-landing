import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function TrainingGuide() {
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
        <h1>Model Training</h1>
        
        <h2>Training Process Overview</h2>
        <p>
          Training is the process where your model learns from data. During training, 
          the model adjusts its parameters to minimize prediction errors.
        </p>

        <h2>Basic Training</h2>
        <pre><code>{`// Basic training configuration
await model.train({
  dataset: trainDataset,
  epochs: 10,
  batchSize: 32,
  learningRate: 0.001,
  optimizer: 'adam',
  validationSplit: 0.2
});`}</code></pre>

        <h2>Advanced Training Options</h2>
        <h3>Custom Training Loop</h3>
        <pre><code>{`// Custom training with callbacks
await model.train({
  dataset: trainDataset,
  epochs: 10,
  callbacks: [
    {
      onEpochEnd: (epoch, logs) => {
        console.log(\`Epoch \${epoch}: loss = \${logs.loss}\`);
      },
      onBatchEnd: (batch, logs) => {
        updateProgressBar(batch / totalBatches);
      }
    }
  ],
  customMetrics: ['accuracy', 'precision', 'recall']
});`}</code></pre>

        <h2>Monitoring Training</h2>
        <p>Key metrics to monitor during training:</p>
        <ul>
          <li>Loss function values</li>
          <li>Accuracy metrics</li>
          <li>Learning rate changes</li>
          <li>Gradient values</li>
        </ul>

        <h2>Hyperparameter Tuning</h2>
        <pre><code>{`// Automatic hyperparameter optimization
const bestParams = await model.tuneHyperparameters({
  parameters: {
    learningRate: [0.001, 0.01, 0.1],
    batchSize: [16, 32, 64],
    layers: [2, 3, 4]
  },
  metric: 'val_accuracy',
  trials: 10
});`}</code></pre>

        <h2>Best Practices</h2>
        <ul>
          <li>Start with a simple model and gradually increase complexity</li>
          <li>Monitor validation metrics to prevent overfitting</li>
          <li>Use early stopping when validation metrics plateau</li>
          <li>Save model checkpoints regularly</li>
        </ul>

        <h2>Next Steps</h2>
        <ul>
          <li>Learn about <Link to="/docs/advanced/deployment">Model Deployment</Link></li>
          <li>Explore <Link to="/docs/advanced/optimization">Model Optimization</Link></li>
          <li>See <Link to="/docs/advanced/distributed-training">Distributed Training</Link></li>
        </ul>
      </motion.div>
    </div>
  );
} 