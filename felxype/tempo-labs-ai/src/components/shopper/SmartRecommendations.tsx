import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Lightbulb, ShoppingBag, TrendingUp, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Recommendation {
  id: string;
  type: 'gap' | 'seasonal' | 'color' | 'brand';
  title: string;
  description: string;
  actionText: string;
  image?: string;
}

interface SmartRecommendationsProps {
  recommendations?: Recommendation[];
}

const defaultRecommendations: Recommendation[] = [
  {
    id: '1',
    type: 'gap',
    title: 'Missing: Winter Boots',
    description: "You haven't purchased winter boots in 3 years. Your last pair was from 2021.",
    actionText: 'Shop Winter Boots',
    image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400&q=80'
  },
  {
    id: '2',
    type: 'color',
    title: 'Complement Your Blues',
    description: 'Based on your color palette (28% navy), you might love warm terracotta tones to create contrast.',
    actionText: 'Explore Terracotta',
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&q=80'
  },
  {
    id: '3',
    type: 'seasonal',
    title: 'Summer Essentials',
    description: "It's getting warmer! Your summer wardrobe could use 2-3 lightweight linen pieces.",
    actionText: 'Shop Linen',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80'
  },
  {
    id: '4',
    type: 'brand',
    title: 'New Brand Alert',
    description: 'Nudie Jeans matches your sustainability values and style. Customers with similar taste love them.',
    actionText: 'Discover Brand',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&q=80'
  }
];

const typeIcons = {
  gap: ShoppingBag,
  seasonal: TrendingUp,
  color: Sparkles,
  brand: Lightbulb
};

const typeColors = {
  gap: 'from-[hsl(var(--terracotta))] to-[hsl(var(--ochre))]',
  seasonal: 'from-[hsl(var(--sage))] to-[hsl(var(--terracotta))]',
  color: 'from-[hsl(var(--ochre))] to-[hsl(var(--terracotta))]',
  brand: 'from-[hsl(var(--charcoal))] to-[hsl(var(--slate))]'
};

export function SmartRecommendations({ recommendations = defaultRecommendations }: SmartRecommendationsProps) {
  return (
    <Card className="p-8 rounded-2xl bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300 noise-texture">
      <div className="space-y-6">
        <div>
          <h2 className="font-display text-4xl font-light text-[hsl(var(--charcoal))] mb-2 flex items-center gap-3">
            <Lightbulb className="w-8 h-8 text-[hsl(var(--ochre))]" />
            Smart Recommendations
          </h2>
          <p className="text-base text-[hsl(var(--slate))]">
            Contextual suggestions based on your shopping patterns
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {recommendations.map((rec, index) => {
            const Icon = typeIcons[rec.type];
            const gradientColor = typeColors[rec.type];

            return (
              <motion.div
                key={rec.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-xl bg-[hsl(var(--cream))] hover:bg-white hover:shadow-lg transition-all duration-300"
              >
                {rec.image && (
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={rec.image}
                      alt={rec.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${gradientColor} opacity-40 group-hover:opacity-30 transition-opacity duration-300`} />
                    <div className="absolute top-4 left-4">
                      <div className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[hsl(var(--charcoal))]" />
                      </div>
                    </div>
                  </div>
                )}

                <div className="p-6">
                  <h3 className="text-lg font-semibold text-[hsl(var(--charcoal))] mb-2">
                    {rec.title}
                  </h3>
                  <p className="text-sm text-[hsl(var(--slate))] mb-4 leading-relaxed">
                    {rec.description}
                  </p>
                  <Button
                    variant="outline"
                    className="w-full group-hover:bg-[hsl(var(--charcoal))] group-hover:text-white transition-colors duration-300"
                  >
                    {rec.actionText}
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Insight Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="p-4 bg-gradient-to-r from-[hsl(var(--cream))] to-white rounded-lg border-l-4 border-[hsl(var(--terracotta))]"
        >
          <p className="text-sm text-[hsl(var(--charcoal))]">
            <strong>💡 Did you know?</strong> You're 85% more likely to love an item that fills a wardrobe gap versus an impulse purchase.
          </p>
        </motion.div>
      </div>
    </Card>
  );
}
