import React from 'react'
export default function Goals(){
  const goals = [
    "Visit all 7 continents",
    "Try signature local dishes in at least 12 countries",
    "Learn basic phrases in 5 languages",
    "Take a sunrise photo from a famous viewpoint"
  ]
  return (
    <section className="card" id="goals">
      <h2>Travel Goals</h2>
      <ul className="goals">
        {goals.map((g,i) => <li key={i}>{g}</li>)}
      </ul>
    </section>
  )
}
