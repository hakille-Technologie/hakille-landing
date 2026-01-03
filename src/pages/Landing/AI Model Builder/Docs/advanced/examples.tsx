import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';

export default function ExamplesGuide() {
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
        <h1>Examples & Use Cases</h1>

        <Tabs defaultValue="image" className="w-full">
          <TabsList>
            <TabsTrigger value="image">Image Classification</TabsTrigger>
            <TabsTrigger value="text">Text Analysis</TabsTrigger>
            <TabsTrigger value="time">Time Series</TabsTrigger>
          </TabsList>

          <TabsContent value="image">
            <Card className="p-6">
              <h2>Image Classification Example</h2>
              
              <h3>1. Create a Dataset</h3>
              <pre><code>{`const dataset = await client.datasets.create({
  name: 'cat-dog-classifier',
  type: 'image',
  labels: ['cat', 'dog']
});

// Upload images
await dataset.upload('./images', {
  preprocessor: 'resize',
  size: [224, 224]
});`}</code></pre>

              <h3>2. Create and Train Model</h3>
              <pre><code>{`const model = await client.models.create({
  name: 'pet-classifier',
  type: 'classification',
  architecture: 'resnet50',
  dataset: dataset.id
});

await model.train({
  epochs: 10,
  batchSize: 32,
  augmentation: {
    rotation: [-15, 15],
    flip: 'horizontal'
  }
});`}</code></pre>

              <h3>3. Make Predictions</h3>
              <pre><code>{`const prediction = await model.predict('./new-image.jpg');
console.log(prediction);
// { class: 'dog', confidence: 0.98 }`}</code></pre>
            </Card>
          </TabsContent>

          <TabsContent value="text">
            <Card className="p-6">
              <h2>Text Analysis Example</h2>
              
              <h3>1. Prepare Text Dataset</h3>
              <pre><code>{`const dataset = await client.datasets.create({
  name: 'sentiment-analysis',
  type: 'text',
  labels: ['positive', 'negative', 'neutral']
});

await dataset.loadCSV('./reviews.csv', {
  textColumn: 'review',
  labelColumn: 'sentiment'
});`}</code></pre>

              <h3>2. Train Sentiment Model</h3>
              <pre><code>{`const model = await client.models.create({
  name: 'sentiment-analyzer',
  type: 'text-classification',
  architecture: 'bert-base',
  dataset: dataset.id
});

await model.train({
  epochs: 3,
  learningRate: 2e-5
});`}</code></pre>
            </Card>
          </TabsContent>

          <TabsContent value="time">
            <Card className="p-6">
              <h2>Time Series Example</h2>
              
              <h3>1. Load Time Series Data</h3>
              <pre><code>{`const dataset = await client.datasets.create({
  name: 'stock-prediction',
  type: 'time-series',
  features: ['price', 'volume', 'sentiment']
});

await dataset.loadTimeSeries('./stock_data.csv', {
  timeColumn: 'date',
  targetColumn: 'price'
});`}</code></pre>

              <h3>2. Create Forecasting Model</h3>
              <pre><code>{`const model = await client.models.create({
  name: 'stock-predictor',
  type: 'forecasting',
  architecture: 'lstm',
  windowSize: 30,
  forecastHorizon: 7
});

await model.train({
  epochs: 100,
  validationSplit: 0.2
});`}</code></pre>
            </Card>
          </TabsContent>
        </Tabs>

        <h2 className="mt-8">Best Practices</h2>
        <ul>
          <li>Always validate your data before training</li>
          <li>Use appropriate preprocessing for your data type</li>
          <li>Monitor training progress and metrics</li>
          <li>Test model performance on validation data</li>
        </ul>

        <h2>Next Steps</h2>
        <ul>
          <li>Explore <Link to="/docs/advanced/custom-models">Custom Model Development</Link></li>
          <li>Learn about <Link to="/docs/advanced/deployment">Model Deployment</Link></li>
          <li>See <Link to="/docs/advanced/optimization">Model Optimization</Link></li>
        </ul>
      </motion.div>
    </div>
  );
} 