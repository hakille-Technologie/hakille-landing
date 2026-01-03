import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Users, 
  MessageSquare, 
  Heart, 
  Share2, 
  Trophy,
  Star
} from 'lucide-react';

const posts = [
  {
    id: 1,
    user: {
      name: "Sarah Chen",
      avatar: "/avatars/sarah.jpg",
      role: "AI Researcher"
    },
    title: "Building a Stable Diffusion Model from Scratch",
    content: "Here's my approach to building a custom stable diffusion model...",
    likes: 234,
    comments: 45,
    shares: 12,
    tags: ["Computer Vision", "Tutorial"]
  },
  {
    id: 2,
    user: {
      name: "Alex Johnson",
      avatar: "/avatars/alex.jpg",
      role: "ML Engineer"
    },
    title: "Optimizing Training Performance",
    content: "Learn how to improve your model's training speed and efficiency...",
    likes: 189,
    comments: 32,
    shares: 8,
    tags: ["Performance", "Best Practices"]
  }
];

const topContributors = [
  {
    name: "Alex Johnson",
    avatar: "/avatars/alex.jpg",
    contributions: 156,
    speciality: "NLP"
  },
  {
    name: "Maria Garcia",
    avatar: "/avatars/maria.jpg",
    contributions: 142,
    speciality: "Computer Vision"
  },
  {
    name: "David Kim",
    avatar: "/avatars/david.jpg",
    contributions: 128,
    speciality: "MLOps"
  }
];

export function CommunitySection() {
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
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-4xl font-bold mb-4">Join Our Community</h2>
            <p className="text-muted-foreground text-lg mb-6">
              Connect with AI enthusiasts, share knowledge, and learn from experts
            </p>
            <div className="flex justify-center gap-4">
              <Button className="gap-2">
                <Users className="h-4 w-4" />
                Join Community
              </Button>
              <Button variant="outline" className="gap-2">
                <MessageSquare className="h-4 w-4" />
                Start Discussion
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Featured Posts */}
            <div className="lg:col-span-2 space-y-6">
              <h3 className="text-2xl font-bold mb-4">Featured Discussions</h3>
              {posts.map((post) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <Avatar>
                        <AvatarImage src={post.user.avatar} />
                        <AvatarFallback>{post.user.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold">{post.user.name}</h4>
                        <p className="text-sm text-muted-foreground">{post.user.role}</p>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold mb-2">{post.title}</h3>
                    <p className="text-muted-foreground mb-4">{post.content}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.map((tag) => (
                        <span key={tag} className="px-2 py-1 rounded-full bg-primary/10 text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-6 text-muted-foreground">
                      <Button variant="ghost" size="sm" className="gap-2">
                        <Heart className="h-4 w-4" />
                        {post.likes}
                      </Button>
                      <Button variant="ghost" size="sm" className="gap-2">
                        <MessageSquare className="h-4 w-4" />
                        {post.comments}
                      </Button>
                      <Button variant="ghost" size="sm" className="gap-2">
                        <Share2 className="h-4 w-4" />
                        {post.shares}
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Top Contributors */}
            <div>
              <Card className="p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-primary" />
                  Top Contributors
                </h3>
                <div className="space-y-4">
                  {topContributors.map((contributor) => (
                    <div key={contributor.name} className="flex items-center gap-4">
                      <Avatar>
                        <AvatarImage src={contributor.avatar} />
                        <AvatarFallback>{contributor.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h4 className="font-semibold">{contributor.name}</h4>
                        <p className="text-sm text-muted-foreground">{contributor.speciality}</p>
                      </div>
                      <div className="flex items-center gap-1 text-primary">
                        <Star className="h-4 w-4" />
                        <span>{contributor.contributions}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  View All Contributors
                </Button>
              </Card>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
