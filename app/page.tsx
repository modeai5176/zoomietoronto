import AnnouncementBar from '@/components/AnnouncementBar'
import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import FeaturedCollections from '@/components/FeaturedCollections'
import BestsellersSection from '@/components/BestsellersSection'
import EditorialSection from '@/components/EditorialSection'
import LookbookSection from '@/components/LookbookSection'
import SocialProofSection from '@/components/SocialProofSection'
import PremiumBanner from '@/components/PremiumBanner'
import CommunitySection from '@/components/CommunitySection'
import NewsletterSection from '@/components/NewsletterSection'
import Footer from '@/components/Footer'

export default function Home() {
  return ( 
    <main className="min-h-screen bg-background">
      <AnnouncementBar />
      <Navbar />
      <HeroSection />
      <FeaturedCollections />
      <BestsellersSection />
      <EditorialSection />
      {/* <LookbookSection /> */}
      <SocialProofSection />
      <PremiumBanner />
      {/* <CommunitySection /> */}
      <NewsletterSection />
      <Footer />
    </main>
  )
}
