import { SiteHeader } from '@/components/site-header'
import { Craftsmanship, Collections, FeaturedProduct, Hero, Marquee, Newsletter, SiteFooter, Testimonials } from '@/components/storefront-sections'

export default function Home() {
  return <main><SiteHeader /><Hero /><Marquee /><Collections /><FeaturedProduct /><Craftsmanship /><Testimonials /><Newsletter /><SiteFooter /></main>
}
