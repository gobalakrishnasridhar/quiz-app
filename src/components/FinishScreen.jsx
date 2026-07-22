function FinishScreen({points, maxPossiblePoints, highScore}) {
  const percentage = (points / maxPossiblePoints) * 100;
  return (
    <>
      <p className="result">
        You have scored {points} out of {maxPossiblePoints} points ({percentage}%).
      </p>
      <p className="highscore">
        (Highscore: {highScore} points)
      </p>
    </>
  )
}

export default FinishScreen