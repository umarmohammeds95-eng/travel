import React from 'react'

const places = [
  {
    name: "Paris, France",
    region: "Europe",
    attraction: "Eiffel Tower & Louvre",
    why: "I want to experience the art, café culture, and romantic streets — and finally see the Eiffel Tower at sunset.",
    img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&q=80"
  },
  {
    name: "Kyoto, Japan",
    region: "Asia",
    attraction: "Fushimi Inari Shrine & Cherry Blossoms",
    why: "The blend of serene temples, traditional teahouses, and seasonal beauty draws me to Kyoto's timeless atmosphere.",
    img: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?w=1200&q=80"
  },
  {
    name: "Reykjavík, Iceland",
    region: "Europe/Arctic",
    attraction: "Northern Lights & Blue Lagoon",
    why: "I want to see the aurora borealis and explore dramatic volcanic landscapes unlike anywhere else on Earth.",
    img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80"
  },
  {
    name: "Machu Picchu, Peru",
    region: "South America",
    attraction: "Ancient Incan Citadel",
    why: "Hiking the Inca Trail and standing among the cloud-swept ruins would be a lifelong dream and a connection to ancient history.",
    img: "https://images.unsplash.com/photo-1505765056475-7a2f7d5e8b3b?w=1200&q=80"
  }
]

export default function Destinations(){
  return (
    <section className="card" id="destinations">
      <h2>Destinations</h2>
      <div className="dest-list">
        {places.map((p, idx) => (
          <article className="dest" key={idx}>
            <img src={p.img} alt={p.name} />
            <div>
              <h3>{p.name}</h3>
              <div className="meta">{p.region} • {p.attraction}</div>
              <p>{p.why}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
