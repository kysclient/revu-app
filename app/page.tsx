import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSwiper } from "@/components/sections/HeroSwiper";
import { StatsStrip } from "@/components/sections/StatsStrip";
import { CategoryRail } from "@/components/sections/CategoryRail";
import { FeaturedCampaigns } from "@/components/sections/FeaturedCampaigns";
import { CuratedShowcase } from "@/components/sections/CuratedShowcase";
import { HotRanking } from "@/components/sections/HotRanking";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { RecentReviews } from "@/components/sections/RecentReviews";
import { BrandMarquee } from "@/components/sections/BrandMarquee";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <HeroSwiper />
        <StatsStrip />
        <CategoryRail />
        <FeaturedCampaigns />
        <CuratedShowcase />
        <HotRanking />
        <HowItWorks />
        <RecentReviews />
        <BrandMarquee />
      </main>
      <Footer />
    </>
  );
}
