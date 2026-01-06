import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Purchase } from '@/types/shopper';
import { Heart, ThumbsDown } from 'lucide-react';
import { useState } from 'react';

interface TasteEvolutionProps {
  purchases: Purchase[];
  onSentimentUpdate?: (purchaseId: string, sentiment: 'love' | 'regret') => void;
}

export function TasteEvolution({ purchases, onSentimentUpdate }: TasteEvolutionProps) {
  const [selectedItem, setSelectedItem] = useState<Purchase | null>(null);

  return (
    <Card className="p-8 rounded-2xl bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300 noise-texture">
      <div className="space-y-6">
        <div>
          <h2 className="font-display text-4xl font-light text-[hsl(var(--charcoal))] mb-2">
            Taste Evolution
          </h2>
          <p className="text-base text-[hsl(var(--slate))]">
            Your style journey through past purchases
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {purchases.map((purchase, index) => (
            <motion.div
              key={purchase.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="group relative cursor-pointer"
              onClick={() => setSelectedItem(purchase)}
            >
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-[hsl(var(--cream))]">
                <img
                  src={purchase.image}
                  alt={purchase.item}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Sentiment Indicator */}
                {purchase.sentiment && (
                  <div className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-lg">
                    {purchase.sentiment === 'love' ? (
                      <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                    ) : (
                      <ThumbsDown className="w-4 h-4 text-gray-500" />
                    )}
                  </div>
                )}

                {/* Item Info on Hover */}
                <div className="absolute bottom-0 left-0 right-0 p-3 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-sm font-semibold">{purchase.item}</p>
                  <p className="text-xs opacity-90">{purchase.brand}</p>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-xs font-mono-data">${purchase.price}</span>
                    {purchase.wearCount && (
                      <span className="text-xs opacity-90">{purchase.wearCount} wears</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Date Badge */}
              <div className="mt-2 text-center">
                <span className="text-xs font-mono-data text-[hsl(var(--slate))]">
                  {new Date(purchase.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Selected Item Detail */}
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 p-6 bg-[hsl(var(--cream))] rounded-xl"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-display font-medium text-[hsl(var(--charcoal))]">
                  {selectedItem.item}
                </h3>
                <p className="text-sm text-[hsl(var(--slate))]">{selectedItem.brand}</p>
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                className="text-sm text-[hsl(var(--slate))] hover:text-[hsl(var(--charcoal))]"
              >
                Close
              </button>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => onSentimentUpdate?.(selectedItem.id, 'love')}
                className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-300 ${
                  selectedItem.sentiment === 'love'
                    ? 'bg-red-500 text-white'
                    : 'bg-white text-[hsl(var(--charcoal))] hover:bg-red-50'
                }`}
              >
                <Heart className="w-5 h-5 inline-block mr-2" />
                Still Love
              </button>
              <button
                onClick={() => onSentimentUpdate?.(selectedItem.id, 'regret')}
                className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-300 ${
                  selectedItem.sentiment === 'regret'
                    ? 'bg-gray-500 text-white'
                    : 'bg-white text-[hsl(var(--charcoal))] hover:bg-gray-50'
                }`}
              >
                <ThumbsDown className="w-5 h-5 inline-block mr-2" />
                Regret
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </Card>
  );
}
