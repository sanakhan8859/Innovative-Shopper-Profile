import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { WishlistItem } from '@/types/shopper';
import { Clock, TrendingDown, TrendingUp } from 'lucide-react';
import { differenceInDays } from 'date-fns';

interface SmartWishlistProps {
  items: WishlistItem[];
  onItemClick?: (item: WishlistItem) => void;
}

export function SmartWishlist({ items, onItemClick }: SmartWishlistProps) {
  const getDaysWatching = (dateAdded: string) => {
    return differenceInDays(new Date(), new Date(dateAdded));
  };

  const getPriceChange = (item: WishlistItem) => {
    return item.currentPrice - item.originalPrice;
  };

  return (
    <Card className="p-8 rounded-2xl bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300 noise-texture">
      <div className="space-y-6">
        <div>
          <h2 className="font-display text-4xl font-light text-[hsl(var(--charcoal))] mb-2">
            Smart Wishlist
          </h2>
          <p className="text-base text-[hsl(var(--slate))]">
            Items you've been watching, with price tracking
          </p>
        </div>

        <div className="space-y-4">
          {items.map((item, index) => {
            const daysWatching = getDaysWatching(item.dateAdded);
            const priceChange = getPriceChange(item);
            const priceChangePercent = ((priceChange / item.originalPrice) * 100).toFixed(0);

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => onItemClick?.(item)}
                className="flex gap-4 p-4 rounded-xl hover:bg-[hsl(var(--cream))] transition-all duration-300 cursor-pointer group"
              >
                <div className="w-24 h-32 rounded-lg overflow-hidden flex-shrink-0 bg-[hsl(var(--cream))]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-[hsl(var(--charcoal))] truncate">
                        {item.name}
                      </h3>
                      <p className="text-sm text-[hsl(var(--slate))]">{item.brand}</p>
                    </div>
                    
                    <div className="text-right">
                      <p className="font-mono-data text-lg font-bold text-[hsl(var(--charcoal))]">
                        ${item.currentPrice}
                      </p>
                      {priceChange !== 0 && (
                        <div className={`flex items-center gap-1 text-xs ${
                          priceChange < 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {priceChange < 0 ? (
                            <TrendingDown className="w-3 h-3" />
                          ) : (
                            <TrendingUp className="w-3 h-3" />
                          )}
                          <span>{priceChangePercent}%</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex items-center gap-1 text-xs text-[hsl(var(--slate))]">
                      <Clock className="w-3 h-3" />
                      <span>
                        Watching for {daysWatching} {daysWatching === 1 ? 'day' : 'days'}
                      </span>
                    </div>
                    
                    {daysWatching > 60 && (
                      <span className="px-2 py-1 bg-[hsl(var(--terracotta))] text-white text-xs rounded-full">
                        Still interested?
                      </span>
                    )}
                  </div>

                  {/* Mini Price History */}
                  {item.priceHistory.length > 1 && (
                    <div className="mt-3 flex gap-1">
                      {item.priceHistory.map((history, idx) => (
                        <div
                          key={idx}
                          className="flex-1 h-2 bg-[hsl(var(--cream))] rounded-full overflow-hidden"
                          title={`${history.date}: $${history.price}`}
                        >
                          <div
                            className="h-full bg-[hsl(var(--sage))]"
                            style={{
                              width: `${(history.price / item.originalPrice) * 100}%`
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="p-4 bg-[hsl(var(--cream))] rounded-lg text-center"
        >
          <p className="text-sm text-[hsl(var(--slate))]">
            💡 <strong>Pro tip:</strong> Items watched for 60+ days are 73% more likely to be purchased
          </p>
        </motion.div>
      </div>
    </Card>
  );
}
