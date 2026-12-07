import { SplitHorizonHero } from '@/components/Hero/SplitHorizonHero';
import { StickyStoryStack } from '@/components/StoryStack/StickyStoryStack';
import { FeaturedMenuPreview } from '@/components/MenuPreview/FeaturedMenuPreview';

export function HomePage() {
  return (
    <main id="main-content">
      <SplitHorizonHero />
      <StickyStoryStack />
      <FeaturedMenuPreview />
    </main>
  );
}
