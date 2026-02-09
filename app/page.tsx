import Image from "next/image";
import Header from '../components/Header'
import Banner from '../components/Banner'
import SmallCards from '../components/SmallCards'
import MediumCard from '../components/MediumCard'
import LargeCards from '../components/LargeCards'
// import image from '/yyyy.png'
import Footer from '../components/Footer'

export default async function Home() {
  const exploreData = await fetch('https://links.papareact.com/pyp')
  .then(
    (res) => res.json()
  )
  const cardsData = await fetch('https://links.papareact.com/zp1')
  .then(
    (res) => res.json()
  )
  return (
    <div>
      <Header />
      <Banner/>

      <main className="max-w-7xl mx-auto px-8 sm:px-16">

        <section className="pt-6">
          <h2 className="text-4xl font-semibold pb-5">Explore Nearby</h2>


          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {exploreData.map(({ img, location, distance })=>(
            <SmallCards key = {img} img={img} distance= {distance} location= {location}/>
          ))}
          </div>
        </section>

        <section>
          <h2 className="text-4xl font-semibold py-8">Live Anywhere</h2>
          <div className="flex overflow-scroll space-x-3 p-3 -ml-3">
            {cardsData.map(({img, title}) =>(
              <MediumCard key = {img} img={img} tittle={title}/>
            ))}
          </div>
        </section>

        <LargeCards
          img= "https://links.papareact.com/4cj" title='The Greatest Outdoors'
          description='Wishlists curated bu Airbnb' buttonTest='get inspired'
          />
      </main>
      <Footer/>
    </div>
  );
}

