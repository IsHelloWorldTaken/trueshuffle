import Card from './Card'

const DealerCards = () => {

  const styleOptions = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'flex-start',
    height: '35vh'
  }

  const cardsStyle = {
    display: 'flex',
    justifyContent: 'center',
    gap: '30px'
  }

  return (
    <div style={styleOptions}>
      <div style={cardsStyle}>
        <Card />
        <Card />
      </div>
      <p>Dealer has: 228</p>
    </div>
  )
}

export default DealerCards