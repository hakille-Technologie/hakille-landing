import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function DatasetsGuide() {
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
        <h1>Dataset Management</h1>
        
        <h2>Introduction to Datasets</h2>
        <p>
          Datasets are collections of data used to train and validate AI models. 
          High-quality datasets are crucial for developing effective AI models.
        </p>

        <h2>Creating a Dataset</h2>
        <pre><code>{`const dataset = await builder.createDataset({
  name: 'image-classification-dataset',
  type: 'image',
  labels: ['cat', 'dog', 'bird'],
  splitRatio: {
    train: 0.7,
    validation: 0.15,
    test: 0.15
  }
});`}</code></pre>

        <h2>Data Preprocessing</h2>
        <p>Common preprocessing steps include:</p>
        <ul>
          <li>Data cleaning and normalization</li>
          <li>Feature scaling</li>
          <li>Handling missing values</li>
          <li>Data augmentation</li>
        </ul>

        <h3>Example: Image Preprocessing</h3>
        <pre><code>{`await dataset.preprocess({
  resize: [224, 224],
  normalize: true,
  augment: {
    rotation: [-15, 15],
    flip: 'horizontal',
    brightness: [-0.1, 0.1]
  }
});`}</code></pre>

        <h2>Dataset Versioning</h2>
        <p>
          Keep track of your dataset versions to ensure reproducibility:
        </p>
        <pre><code>{`// Create a new version
const newVersion = await dataset.createVersion({
  name: 'v2',
  description: 'Added new samples and fixed labels'
});

// Switch between versions
await dataset.switchVersion('v2');`}</code></pre>

        <h2>Best Practices</h2>
        <ul>
          <li>Always validate data quality before training</li>
          <li>Use consistent preprocessing across training and inference</li>
          <li>Maintain proper train/validation/test splits</li>
          <li>Document data collection and preprocessing steps</li>
        </ul>

        <h2>Next Steps</h2>
        <ul>
          <li>Learn about <Link to="/docs/core-concepts/training">Model Training</Link></li>
          <li>Explore <Link to="/docs/advanced/data-augmentation">Data Augmentation</Link></li>
          <li>See <Link to="/docs/advanced/custom-preprocessing">Custom Preprocessing</Link></li>
        </ul>
      </motion.div>
    </div>
  );
} 