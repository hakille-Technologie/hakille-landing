import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Search,
  Calendar,
  Clock,
  ArrowRight,
  Tag
} from 'lucide-react';

const featuredPost = {
  title: "The Future of AI Model Building",
  excerpt: "Discover how AI Model Builder is revolutionizing the way we create and deploy machine learning models...",
  author: {
    name: "Dr. Emma Wilson",
    avatar: "/avatars/emma.jpg",
    role: "AI Research Lead"
  },
  date: "Dec 31, 2023",
  readTime: "8 min read",
  image: "/blog/featured.jpg",
  tags: ["AI", "Machine Learning", "Future Tech"]
};

const recentPosts = [
  {
    id: 1,
    title: "Getting Started with Transfer Learning",
    excerpt: "Learn how to leverage pre-trained models to accelerate your AI development...",
    author: {
      name: "Michael Chen",
      avatar: "/avatars/michael.jpg",
      role: "ML Engineer"
    },
    date: "Dec 30, 2023",
    readTime: "5 min read",
    image: "/blog/transfer-learning.jpg",
    tags: ["Tutorial", "Machine Learning"]
  },
  {
    id: 2,
    title: "Best Practices for Model Deployment",
    excerpt: "Explore the essential steps and considerations for deploying AI models in production...",
    author: {
      name: "Lisa Anderson",
      avatar: "/avatars/lisa.jpg",
      role: "MLOps Engineer"
    },
    date: "Dec 29, 2023",
    readTime: "7 min read",
    image: "/blog/deployment.jpg",
    tags: ["MLOps", "Best Practices"]
  }
];

const categories = [
  { name: "Tutorials", count: 42 },
  { name: "Case Studies", count: 28 },
  { name: "Research", count: 35 },
  { name: "News", count: 20 },
  { name: "Updates", count: 15 }
];

export function BlogSection() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-12"
        >
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-4">Latest from Our Blog</h2>
            <p className="text-muted-foreground text-lg">
              Insights, tutorials, and updates from the AI Model Builder team
            </p>
          </div>

          {/* Search */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search articles..."
                className="pl-10"
              />
            </div>
          </div>

          {/* Featured Post */}
          <Card className="relative overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid md:grid-cols-2 gap-6 p-6"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={featuredPost.author.avatar} />
                    <AvatarFallback>{featuredPost.author.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{featuredPost.author.name}</h3>
                    <p className="text-sm text-muted-foreground">{featuredPost.author.role}</p>
                  </div>
                </div>

                <h2 className="text-3xl font-bold">{featuredPost.title}</h2>
                <p className="text-muted-foreground">{featuredPost.excerpt}</p>

                <div className="flex flex-wrap gap-2">
                  {featuredPost.tags.map((tag) => (
                    <span key={tag} className="px-2 py-1 rounded-full bg-primary/10 text-xs">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {featuredPost.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {featuredPost.readTime}
                  </span>
                </div>

                <Button className="gap-2">
                  Read More
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>

              <div className="relative aspect-video rounded-lg overflow-hidden">
                <img
                  src={featuredPost.image}
                  alt="Featured post"
                  className="object-cover w-full h-full"
                />
              </div>
            </motion.div>
          </Card>

          {/* Recent Posts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-bold mb-6">Recent Articles</h3>
              <div className="space-y-6">
                {recentPosts.map((post) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="p-6">
                      <div className="grid md:grid-cols-3 gap-6">
                        <div className="relative aspect-video rounded-lg overflow-hidden">
                          <img
                            src={post.image}
                            alt={post.title}
                            className="object-cover w-full h-full"
                          />
                        </div>
                        <div className="md:col-span-2 space-y-4">
                          <div className="flex items-center gap-4">
                            <Avatar>
                              <AvatarImage src={post.author.avatar} />
                              <AvatarFallback>{post.author.name[0]}</AvatarFallback>
                            </Avatar>
                            <div>
                              <h4 className="font-semibold">{post.author.name}</h4>
                              <p className="text-sm text-muted-foreground">{post.author.role}</p>
                            </div>
                          </div>

                          <h3 className="text-xl font-bold">{post.title}</h3>
                          <p className="text-muted-foreground">{post.excerpt}</p>

                          <div className="flex flex-wrap gap-2">
                            {post.tags.map((tag) => (
                              <span key={tag} className="px-2 py-1 rounded-full bg-primary/10 text-xs">
                                {tag}
                              </span>
                            ))}
                          </div>

                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {post.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {post.readTime}
                            </span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="text-xl font-bold mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <Button
                      key={category.name}
                      variant="ghost"
                      className="w-full justify-between"
                    >
                      <span className="flex items-center gap-2">
                        <Tag className="h-4 w-4" />
                        {category.name}
                      </span>
                      <span className="text-muted-foreground">{category.count}</span>
                    </Button>
                  ))}
                </div>
              </Card>

              {/* Newsletter */}
              <Card className="p-6">
                <h3 className="text-xl font-bold mb-2">Newsletter</h3>
                <p className="text-muted-foreground mb-4">
                  Get the latest articles and news delivered to your inbox.
                </p>
                <div className="space-y-2">
                  <Input placeholder="Enter your email" />
                  <Button className="w-full">Subscribe</Button>
                </div>
              </Card>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
