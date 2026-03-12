import * as React from "react"
import './App.css'


const choices = ["Rock", "Paper", "Scissors"]
const decider = (user,comp) => {
  if (user === comp) {
    return "tie"
  } else if (user === "Rock" && comp === "Paper") {
    return "program"
  } else if (user === "Paper" && comp === "Scissors") {
    return "program"
  } else if (user === "Scissors" && comp === "Rock") {
    return "program"
  }else {
    return "user"
  }
}

const choiceSelector = () => {return choices[Math.floor(Math.random() * choices.length)]} 


const rpsReducer = (state,action) => {
  switch(action.type) {
    case 'GAME_INIT':
      return {
        ...state,
        isStart: true,
        programChoice : choiceSelector(),
        isStop:false,
      }
    case 'OPTION_SELECTED':
      return {
        ...state,
        isStart:false,
        isStop:true,
        programChoice:action.payload
        
      }
    case 'EXIT':
      return {
        ...state,
        isStart:false,
        isStop:false,
      }
    case 'CHECK_INIT':
      return {
        ...state,
        isCheck:true
      }
     case 'CHECK_BACK':
      return {
        ...state,
        isCheck:false
      }
      default:
        return state
  }

}

const App = () => {
  let initialScore = JSON.parse(localStorage.getItem("score"))
  const [game,handleGame] = React.useReducer(
    rpsReducer,
    {isStart:false,isCheck:false,isStop:false,programChoice:''}
  )
  const [score,setScore] = React.useState(initialScore || {program:0,user:0})
  const [winner,setWinner] = React.useState('')
  const [userChoice,setUserChoice] = React.useState('')

  React.useEffect(()=>{
    localStorage.setItem("score",JSON.stringify(score))
  },[score])

  const handleStart = () => {
    handleGame({type:'GAME_INIT'})
  }
  
  const handleCheck = () => {
    handleGame({type:'CHECK_INIT'})
  }

  const handleCheckBack = () => {
    handleGame({type:'CHECK_BACK'})
  }
  const handlePlayAgain = () => {
    handleGame({type:'GAME_INIT'})
  }
  const handleExit = () => {
    handleGame({type:'EXIT'})
  }
  const handleOption = (e) => {
    let usersChoice = e.target.value
    let compChoice = game.programChoice
    let winner = decider(usersChoice,compChoice)
    switch (winner) {
      case "program" :
        setScore({program:score.program+1,user:score.user})
        setWinner("program")
        break;
      case "user" :
        setScore({program:score.program,user:score.user+1})
        setWinner("user")
        break;
      case "tie" :
        setWinner("tie")
        break;
    }
    setUserChoice(usersChoice)
    handleGame ({type:'OPTION_SELECTED',payload:compChoice})
  }
  const handleClear = () => {
    localStorage.removeItem("score")
    setScore({program:0,user:0})
  } 
  return <>
    {game.isCheck||(game.isStart)||(game.isStop)||<StartPage handleStart={handleStart} handleCheck={handleCheck} />}
    {(game.isCheck) && <CheckScore handleCheckBack={handleCheckBack} report={score} handleClear={handleClear} />}
    {(game.isStart)&& <GamePage handleOption={handleOption} />}
    {(game.isStop) && <ResultPage handlePlayAgain={handlePlayAgain} handleExit={handleExit} userChoice={userChoice} programChoice={game.programChoice} report={score} winner={winner}/>}

  </>     
}

const StartPage = ({ handleStart, handleCheck }) => {

  return <>
    <h1>Rock,Paper,Scissors</h1>
    <button onClick={handleStart} className="start-btns">Start</button>
    <button onClick={handleCheck} className="start-btns">Check Score</button>
  </>
}

const CheckScore = ({ handleCheckBack,report,handleClear }) => {


  return <div className="check-score-page">
    <h2>The Score is:</h2>
    <ul>
      <li>Program: <span>{report["program"]}</span></li>
      <li>User: <span>{report["user"]}</span></li>
    </ul>
    <button onClick={handleCheckBack} className="check-btns">Back</button>
    <button onClick={handleClear} className="check-btns">Delete Score</button>
  </div>
}

const GamePage = ({ handleOption }) => {
  return <div className="game-page">
    <ChoiceAnimation />
    <div>
      <p>Select a option</p>
      <div className="user-options">
        {choices.map((i)=> {
          return <button onClick={handleOption} value={i} key={i} className="choice-btns">{i}</button>
        })}
      </div>
    </div>
  </div>
}


const ChoiceAnimation = () => {
  const [index, setIndex] = React.useState(0)

  React.useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % choices.length)
    }, 500)

    return () => clearInterval(interval)
  }, [])

  return <button className="choice-btns">{choices[index]}</button>
}



const ResultPage = ({ handlePlayAgain, handleExit, userChoice, programChoice, report, winner }) => {
  return <div className="result-page">
    <p>Program's Choice</p>
    <p className="choice">{programChoice}</p>
    <div className="result-display">
      <h2>{(winner === "user")  ? "You Won": (winner==="program") ? "The Program Won" : "It was a Tie"}</h2>
      <p>The Score is</p>
      <ul>
        <li>Program: <span>{report['program']}</span></li>
        <li>User: <span>{report['user']}</span></li>
      </ul>
    </div>
    <p>Your Choice</p>
    <p className="choice">{userChoice}</p>
    <div className="result-page-btns">
      <button onClick={handlePlayAgain} className="result-btns">Play Again</button>
      <button onClick={handleExit} className="result-btns">Exit</button>
    </div>
    </div>
}
export default App
