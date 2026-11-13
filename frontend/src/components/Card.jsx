import ascii_deck from '../utils/ascii_deck'

const Card = ({ cardObj }) => {
  console.log(cardObj)
  const { value, suit } = cardObj

  const { card } = ascii_deck[suit].find(card => card.id === value)

  return (
    <div>
      <pre>
        {card.map((line, index) => <div key={index}>{line}</div>)}
      </pre>
    </div>
  )
}

export default Card
