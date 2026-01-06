import { motion } from 'framer-motion';
import { ColorPreference } from '@/types/shopper';
import { Card } from '@/components/ui/card';
import { Tag, TrendingUp } from 'lucide-react';

interface StyleDNACardProps {
  colors: ColorPreference[];
  brands: string[];
  priceRange: { min: number; max: number };
  onColorClick?: (color: ColorPreference) => void;
}

export function StyleDNACard({ colors, brands, priceRange, onColorClick }: StyleDNACardProps) {
  return (
    <Card className="p-8 rounded-2xl bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300 noise-texture">
      <div className="space-y-8">
        <div>
          <h2 className="font-display text-4xl font-light text-[hsl(var(--charcoal))] mb-2">
            Style DNA
          </h2>
          <p className="text-base text-[hsl(var(--slate))]">
            Your unique aesthetic fingerprint
          </p>
        </div>

        {/* Color Palette */}
        <div>
          <h3 className="text-sm font-semibold tracking-wide uppercase text-[hsl(var(--charcoal))] mb-4 flex items-center gap-2">
            <Tag className="w-4 h-4" />
            Color Palette
          </h3>
          <div className="flex gap-3 flex-wrap">
            {colors.map((color, index) => (
              <motion.button
                key={color.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => onColorClick?.(color)}
                className="group relative"
              >
                <div
                  className="w-20 h-20 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110 cursor-pointer"
                  style={{ backgroundColor: color.hex }}
                />
                <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-[hsl(var(--charcoal))] transition-all duration-300" />
                <div className="mt-2 text-center">
                  <p className="text-xs font-medium text-[hsl(var(--charcoal))]">
                    {color.name}
                  </p>
                  <p className="text-xs font-mono-data text-[hsl(var(--slate))]">
                    {color.percentage}%
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Favorite Brands */}
        <div>
          <h3 className="text-sm font-semibold tracking-wide uppercase text-[hsl(var(--charcoal))] mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Favorite Brands
          </h3>
          <div className="flex flex-wrap gap-2">
            {brands.map((brand, index) => (
              <motion.div
                key={brand}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="px-4 py-2 rounded-full bg-[hsl(var(--cream))] text-[hsl(var(--charcoal))] text-sm font-medium hover:bg-[hsl(var(--charcoal))] hover:text-[hsl(var(--cream))] transition-colors duration-300 cursor-pointer"
              >
                {brand}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <h3 className="text-sm font-semibold tracking-wide uppercase text-[hsl(var(--charcoal))] mb-4">
            Price Comfort Zone
          </h3>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <div className="h-2 bg-[hsl(var(--cream))] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-[hsl(var(--terracotta))] to-[hsl(var(--sage))]"
                />
              </div>
            </div>
          </div>
          <div className="flex justify-between mt-3">
            <span className="font-mono-data text-lg font-semibold text-[hsl(var(--charcoal))]">
              ${priceRange.min}
            </span>
            <span className="font-mono-data text-lg font-semibold text-[hsl(var(--charcoal))]">
              ${priceRange.max}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}
