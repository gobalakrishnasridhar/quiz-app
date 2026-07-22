import { useEffect, useReducer, useState } from 'react';
import Header from './Header';
import Loader from './Loader';
import Error from './Error';
import Main from './Main';
import StartScreen from './StartScreen';
import Question from './Question';
import Progress from './Progress';
import Next from './Next';
import FinishScreen from './FinishScreen';
import './../index.css'

const reducer = (state, action) => {
  switch(action.type) {
    case 'dataReceived':
      return {
        ...state,
        questions: action.payload,
        status: 'ready'
      }
    case 'dataFailed':
      return {
        ...state,
        status: 'error'
      }
    case 'start': 
      return {
        ...state,
        status: 'active'
      }
    case 'newAnswer':
      const question = state.questions[state.index]
      return {
        ...state,
        answer: action.payload,
        points: question.correctOption === action.payload
          ? state.points + question.points
          : state.points
      }
    case 'nextQuestion':
      return {
        ...state,
        answer: null,
        index: state.index + 1
      }
    case 'finish':
      return {
        ...state,
        status: 'finished',
        highScore: state.highScore < state.points ? state.points : state.highScore
      }
    default:
      new Error('Unknown action')
  }
}
const initialState = {
  questions: [],
  status: 'loading',
  index: 0,
  answer: null,
  points: 0,
  highScore: 0
}

function App() {
  const [{status, questions, index, answer, points, highScore}, dispatch] = useReducer(reducer, initialState)
  const numQuestions = questions.length
  const maxPossiblePoints = questions.reduce((x, y) => x + y.points, 0)

  useEffect(function() {
    fetch('http://localhost:9020/questions')
      .then(res => res.json())
      .then(res => dispatch({ payload: res, type: 'dataReceived' }))
      .catch(res => dispatch({ type: 'dataFailed' }))
  }, [])
  return (
    <div className='app' >
      <Header />
      <Main>
        {status === 'loading' && <Loader />}
        {status === 'error' && <Error />}
        {status === 'ready' && <StartScreen numQuestions={numQuestions} dispatch={dispatch}/>}
        {status === 'active' && <>
          <Progress index={index} answer={answer} points={points} maxPossiblePoints={maxPossiblePoints} numQuestions={numQuestions}/>
          <Question question={questions[index]} dispatch={dispatch} answer={answer}/>
          <Next answer={answer} dispatch={dispatch} numQuestions={numQuestions} index={index} />
        </>}
        {status === 'finished' && <FinishScreen points={points} maxPossiblePoints={maxPossiblePoints} highScore={highScore} />}
      </Main>
    </div>
  )
}

export default App
