import { motion } from 'framer-motion';
import { useState } from 'react';
import { StyleDNACard } from '@/components/shopper/StyleDNACard';
import { WardrobeComposition } from '@/components/shopper/WardrobeComposition';
import { ShoppingRhythm } from '@/components/shopper/ShoppingRhythm';
import { TasteEvolution } from '@/components/shopper/TasteEvolution';
import { SustainabilityScorecard } from '@/components/shopper/SustainabilityScorecard';
import { SmartWishlist } from '@/components/shopper/SmartWishlist';
import { GoalTracker } from '@/components/shopper/GoalTracker';
import { SmartRecommendations } from '@/components/shopper/SmartRecommendations';
import { OnboardingFlow, OnboardingAnswers } from '@/components/shopper/OnboardingFlow';
import {
  mockShopperProfile,
  mockPurchases,
  mockWardrobeCategories,
  mockSustainabilityMetrics,
  mockWishlist,
  mockTimelineData
} from '@/data/mockData';
import { User, Settings, Share2, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ShopperProfile() {
  const [profile] = useState(mockShopperProfile);
  const [showOnboarding, setShowOnboarding] = useState(!profile.onboardingComplete);

  const handleOnboardingComplete = (answers: OnboardingAnswers) => {
    console.log('Onboarding completed with answers:', answers);
    setShowOnboarding(false);
  };

  if (showOnboarding) {
    return <OnboardingFlow onComplete={handleOnboardingComplete} />;
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.4, 0, 0.2, 1]
      }
    }
  };

  return (
    <div className="min-h-screen bg-[hsl(var(--cream))] noise-texture">
      {/* Hero Section */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white border-b border-[hsl(var(--cream))]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4 sm:gap-6">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[hsl(var(--terracotta))] to-[hsl(var(--sage))] flex items-center justify-center flex-shrink-0">
                <User className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
              <div>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-6xl font-extralight text-[hsl(var(--charcoal))] mb-1 sm:mb-2">
                  {profile.name}
                </h1>
                <p className="text-sm sm:text-base lg:text-lg text-[hsl(var(--slate))]">
                  Your Intelligent Shopping Companion
                </p>
              </div>
            </div>

            <div className="flex gap-3 self-end sm:self-auto">
              <Button variant="outline" size="icon" className="rounded-full h-10 w-10">
                <Settings className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full h-10 w-10">
                <Share2 className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full h-10 w-10">
                <Download className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <motion.main
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12"
      >
        {/* Section 1: Style DNA & Wardrobe Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-8 lg:mb-12">
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <StyleDNACard
              colors={profile.preferences.colors}
              brands={profile.preferences.brands}
              priceRange={profile.preferences.priceRange}
              onColorClick={(color) => console.log('Color clicked:', color)}
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <WardrobeComposition
              categories={mockWardrobeCategories}
              onCategoryClick={(category) => console.log('Category clicked:', category)}
            />
          </motion.div>
        </div>

        {/* Section 2: Shopping Rhythm */}
        <motion.div variants={itemVariants} className="mb-8 lg:mb-12">
          <ShoppingRhythm
            timelineData={mockTimelineData}
            onPeriodClick={(data) => console.log('Period clicked:', data)}
          />
        </motion.div>

        {/* Section 3: Taste Evolution */}
        <motion.div variants={itemVariants} className="mb-8 lg:mb-12">
          <TasteEvolution
            purchases={mockPurchases}
            onSentimentUpdate={(id, sentiment) => console.log('Sentiment updated:', id, sentiment)}
          />
        </motion.div>

        {/* Section 4: Goals & Sustainability */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-8 lg:mb-12">
          <motion.div variants={itemVariants}>
            <GoalTracker
              goals={profile.goals}
              onGoalClick={(goal) => console.log('Goal clicked:', goal)}
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <SustainabilityScorecard metrics={mockSustainabilityMetrics} />
          </motion.div>
        </div>

        {/* Section 5: Wishlist */}
        <motion.div variants={itemVariants} className="mb-8 lg:mb-12">
          <SmartWishlist
            items={mockWishlist}
            onItemClick={(item) => console.log('Wishlist item clicked:', item)}
          />
        </motion.div>

        {/* Section 6: Smart Recommendations */}
        <motion.div variants={itemVariants} className="mb-8 lg:mb-12">
          <SmartRecommendations />
        </motion.div>

        {/* Footer Insights */}
        <motion.div
          variants={itemVariants}
          className="mt-12 lg:mt-16 p-6 lg:p-8 rounded-2xl bg-gradient-to-r from-[hsl(var(--charcoal))] to-[hsl(var(--slate))] text-white"
        >
          <div className="max-w-3xl">
            <h3 className="font-display text-2xl lg:text-3xl font-light mb-3 lg:mb-4">
              Your Style Story
            </h3>
            <p className="text-base lg:text-lg opacity-90 leading-relaxed">
              Over the past 4 months, you've built a thoughtful wardrobe that reflects your values. 
              With a <strong>cost-per-wear of $8.50</strong> and <strong>67% ethical brand purchases</strong>, 
              you're making conscious choices that align with both your aesthetic and environmental goals. 
              Your spring wardrobe leans toward neutral tones—ready to add a pop of color?
            </p>
          </div>
        </motion.div>
      </motion.main>
    </div>
  );
}
