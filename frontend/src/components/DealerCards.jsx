import Card from './Card'

const DealerCards = () => {

  return (
    <div className='table'>
      <div className='cardsStyle'>
        <Card />
        <Card />
      </div>
      <p>Dealer has: 228</p>
    </div>
  )
}

export default DealerCards