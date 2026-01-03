import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function DeploymentGuide() {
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
        <h1>Model Deployment</h1>
        
        <h2>Deployment Options</h2>
        <p>
          AI Model Builder offers several deployment options to suit your needs:
        </p>
        <ul>
          <li>Cloud API Endpoint</li>
          <li>Docker Container</li>
          <li>Edge Devices</li>
          <li>Browser-based (TensorFlow.js)</li>
        </ul>

        <h2>Cloud Deployment</h2>
        <pre><code>{`// Deploy model to cloud
const deployment = await model.deploy({
  type: 'cloud',
  scaling: {
    minInstances: 1,
    maxInstances: 5,
    targetConcurrency: 80
  },
  monitoring: true
});

// Get prediction endpoint
const endpoint = deployment.endpoint;`}</code></pre>

        <h2>Docker Deployment</h2>
        <pre><code>{`// Generate Docker container
await model.export({
  format: 'docker',
  options: {
    includeDependencies: true,
    optimizeSize: true,
    gpu: false
  }
});`}</code></pre>

        <h2>Edge Deployment</h2>
        <pre><code>{`// Optimize and export for edge devices
const edgeModel = await model.optimize({
  target: 'edge',
  quantize: true,
  format: 'tflite'
});

await edgeModel.export({
  format: 'edge',
  platform: 'raspberry-pi'
});`}</code></pre>

        <h2>Browser Deployment</h2>
        <pre><code>{`// Convert to TensorFlow.js format
const browserModel = await model.convert({
  format: 'tfjs',
  optimize: true
});

// Export model files
await browserModel.export({
  format: 'web',
  outputPath: './web-model'
});`}</code></pre>

        <h2>Monitoring & Maintenance</h2>
        <ul>
          <li>Set up monitoring alerts</li>
          <li>Track model performance</li>
          <li>Monitor resource usage</li>
          <li>Schedule regular updates</li>
        </ul>

        <h2>Best Practices</h2>
        <ul>
          <li>Test thoroughly in staging environment</li>
          <li>Implement gradual rollout</li>
          <li>Set up proper monitoring</li>
          <li>Plan for model updates</li>
          <li>Consider scaling requirements</li>
        </ul>

        <h2>Next Steps</h2>
        <ul>
          <li>Learn about <Link to="/docs/advanced/monitoring">Monitoring</Link></li>
          <li>Explore <Link to="/docs/advanced/scaling">Scaling Strategies</Link></li>
          <li>See <Link to="/docs/advanced/security">Security Best Practices</Link></li>
        </ul>
      </motion.div>
    </div>
  );
} 