import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import NicheGrid from '@/components/NicheGrid'
import Footer from '@/components/Footer'
import TopProjects from '@/components/TopProjects'

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <TopProjects />
      <NicheGrid />
      <Footer />
    </main>
  )
}
