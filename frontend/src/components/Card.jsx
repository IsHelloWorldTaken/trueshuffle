import ascii_deck from '../utils/ascii_deck'

const Card = () => {
  const { clubs, diamonds, hearts, spades, back } = ascii_deck

  const { card } = spades.find(card => card.id === 'Q')

  return (
    <div>
      <pre>
        {card.map((line, index) => <div key={index}>{line}</div>)}
      </pre>
    </div>
  )
}

export default Card
