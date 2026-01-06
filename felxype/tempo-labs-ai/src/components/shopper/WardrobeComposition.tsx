import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { WardrobeCategory } from '@/types/shopper';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface WardrobeCompositionProps {
  categories: WardrobeCategory[];
  onCategoryClick?: (category: WardrobeCategory) => void;
}

export function WardrobeComposition({ categories, onCategoryClick }: WardrobeCompositionProps) {
  return (
    <Card className="p-8 rounded-2xl bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300 noise-texture">
      <div className="space-y-6">
        <div>
          <h2 className="font-display text-4xl font-light text-[hsl(var(--charcoal))] mb-2">
            Wardrobe Composition
          </h2>
          <p className="text-base text-[hsl(var(--slate))]">
            Your closet breakdown by category
          </p>
        </div>

        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categories}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="percentage"
                onClick={(data) => onCategoryClick?.(data)}
                style={{ cursor: 'pointer' }}
              >
                {categories.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.color}
                    stroke="white"
                    strokeWidth={3}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--cream))',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}
                formatter={(value: number) => [`${value}%`, 'Percentage']}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {categories.map((category, index) => (
            <motion.button
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => onCategoryClick?.(category)}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-[hsl(var(--cream))] transition-colors duration-300 cursor-pointer group"
            >
              <div
                className="w-4 h-4 rounded-full flex-shrink-0 group-hover:scale-125 transition-transform duration-300"
                style={{ backgroundColor: category.color }}
              />
              <div className="flex-1 text-left">
                <p className="text-sm font-semibold text-[hsl(var(--charcoal))]">
                  {category.name}
                </p>
                <p className="text-xs font-mono-data text-[hsl(var(--slate))]">
                  {category.count} items
                </p>
              </div>
              <span className="font-mono-data text-sm font-semibold text-[hsl(var(--charcoal))]">
                {category.percentage}%
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </Card>
  );
}
