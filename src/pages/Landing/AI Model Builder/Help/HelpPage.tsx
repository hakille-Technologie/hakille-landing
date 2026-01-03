import React from 'react';

export function HelpPage() {
  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Help Center</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="p-6 bg-card rounded-lg border">
          <h2 className="text-xl font-semibold mb-4">Getting Started</h2>
          <p className="text-muted-foreground mb-4">
            Learn the basics of AI Model Builder and start creating your first model.
          </p>
          <a href="#" className="text-primary hover:underline">
            Read more →
          </a>
        </div>
        <div className="p-6 bg-card rounded-lg border">
          <h2 className="text-xl font-semibold mb-4">Documentation</h2>
          <p className="text-muted-foreground mb-4">
            Explore our comprehensive documentation and API references.
          </p>
          <a href="#" className="text-primary hover:underline">
            View docs →
          </a>
        </div>
        <div className="p-6 bg-card rounded-lg border">
          <h2 className="text-xl font-semibold mb-4">FAQs</h2>
          <p className="text-muted-foreground mb-4">
            Find answers to commonly asked questions about our platform.
          </p>
          <a href="#" className="text-primary hover:underline">
            Browse FAQs →
          </a>
        </div>
      </div>
    </div>
  );
}
