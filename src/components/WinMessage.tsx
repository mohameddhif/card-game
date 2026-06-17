import React from 'react'

interface WinMessageProps {
  moves: number;
}

const WinMessage: React.FC<WinMessageProps> = ({moves}) => {
  return (
    <div className='win-message'>
      <h2>Congrats</h2>
      <p>You completed in {moves} moves</p>
    </div>
  )
}

export default WinMessage
