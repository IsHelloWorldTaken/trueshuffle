const Card = () => {
  // ♠ ♥ ♦ ♣

  const ace = [
    ' _________ ',
    '|A        |',
    '|+   *    |',
    '|    !    |',
    '|  *-+-*  |',
    '|   ~~~  +|',
    '|        V|',
    ' ~~~~~~~~~ '
  ]

  return (
    <div>
      <pre>
        {ace.map((line, index) => <div key={index}>{line}</div>)}
      </pre>
    </div>
  )
}

export default Card
