import ArticleList from "./components/ArticleList"

function App() {

  const articles = [
    {
      id: 1,
      title: "Hualien - Fenglin Township",
      body: "Fenglin Township is an agricultural area in the sleepy East Rift Valley. There’s a train station, but few tourists disembark, and the rhythms of daily life remain simple and slow-paced. Each day, the sun rises above the Coastal Mountain Range, passes over the neat grid of roads and fields on the valley floor – a relic of Japanese-era town planning – and then sinks below the far-off peaks of the Central Mountain Range.",
      img: "taiwan.jpg",
      alt: "Taiwan Pic",
      featured: false
    },
    {
      id: 2,
      title: "A Local's Guide to Sao Paulo",
      body: "The first time I landed at Sao Paulo’s Congonhas airport (the domestic one in the Campo Belo neighborhood), I found myself quite literally in awe. As you reach the city, the forested peaks of the Serra do Mar mountains give way, first to an expanse of low red brick buildings and then, suddenly, to high rises. More than you can imagine. For almost 20 minutes of flight, that’s all you can see; the horizon practically lost in an endless sea of apartment towers. It’s one hell of an introduction.",
      img: "sao-paulo.jpg",
      alt: "Sao Paulo Pic",
      featured: false
    },
    {
      id: 3,
      title: "This Tiny Caribbean Island Is The World's First 'Blue Desitnation'",
      body: "In Blue Zones, residents tend to enjoy remarkable health and unexpected longevity—and in the Caribbean, there's an entire island embodying this health-first, preservation-minded ethos. Named the world's first 'Blue Destination,' Bonaire has been dedicated to preserving its delicate ecosystems for decades, protecting 20 percent of its land and 100 percent of its oceans. Thanks to the island's forward-thinking sustainability practices and its safe distance outside of the main hurricane belt, Bonaire boasts some of the world's most pristine reefs, teeming with life and color.",
      img: "bonaire.jpg",
      alt: "Bonaire Pic",
      featured: true
    }
  ]

  return (
    <>
      <h1>Iterating Props Exercise</h1>
      <ArticleList articles={articles} />
    </>
  )
}

export default App

//2:55pm
// data in app.jsx