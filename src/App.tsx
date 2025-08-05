import { useState, type MouseEventHandler, JSX } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

interface Letter {
  'romaji': string,
  'hiragana': string,
  'katakana': string
}

const japaneseAlphabet: Letter[] = [
  {romaji: 'a', hiragana: 'a', katakana: 'a'},
  {romaji: 'i', hiragana: 'i', katakana: 'i'},
  {romaji: 'u', hiragana: 'u', katakana: 'u'},
  {romaji: 'e', hiragana: 'e', katakana: 'e'},
  {romaji: 'o', hiragana: 'o', katakana: 'o'},
]

type StudyingMode = 'SELECTION' | 'HIRA_TO_ROMAJI' | 'ROMAJI_TO_HIRA' | 'KATA_TO_ROMAJI' | 'ROMAJI_TO_KATA'

type SortingMode = 'RANDOM' | 'SEQUENTIAL'

function LetterCard({letter} : {letter: string}){
  return <div>
    {letter}
  </div>
}

function LetterGuessingBlock(questionString: string, answerString: string){

  const [showAnswer, setShowAnswer] = useState<boolean>(false)

  const handleShowAnswer = () => {
    setShowAnswer((prev) => !prev)
  }

  return <>
  <div>
    <LetterCard letter={questionString}/>
    {showAnswer ? <LetterCard letter={answerString}/> : null}
  <div></div>
  </div>
  <button onClick={handleShowAnswer}>Show answer</button>
  </>
}

function ModeSelection({setStudyingMode} : {setStudyingMode: React.Dispatch<React.SetStateAction<StudyingMode>>}){
  
  const handleSetStudyingMode = (mode: StudyingMode) => {
    return () => setStudyingMode(mode)
  }

  return <>
      <button onClick={handleSetStudyingMode('HIRA_TO_ROMAJI')}>Hiragana to Romaji</button>
      <button onClick={handleSetStudyingMode('HIRA_TO_ROMAJI')}>Romaji to Hiragana</button>
      <button onClick={handleSetStudyingMode('HIRA_TO_ROMAJI')}>Katakana to Romaji</button>
      <button onClick={handleSetStudyingMode('HIRA_TO_ROMAJI')}>Romaji to Katakana</button>
  </>
}

interface LetterSorterState {
  sortingMode: SortingMode,
  index: number
}

function useLettersSorter(alphabet: Letter[], initialIndex: number){
  const [state, setState] = useState<LetterSorterState>({sortingMode: 'SEQUENTIAL', index: initialIndex})

  const getNewLetter = () => {
    let index = state.index 

    switch(state.sortingMode){

      case 'SEQUENTIAL':
        index += 1
        if (index > alphabet.length){
          index = 0
        }
        break

      case 'RANDOM':
        while (index == state.index){
          index = Math.floor(Math.random() * alphabet.length)
        }

    }
    setState({...state, index: index})
  }

  return state, setState, getNewLetter 
}

function App() {

  const [studyingMode, setStudyingMode] = useState<StudyingMode>('SELECTION')

  let x : JSX.Element = <>Selected</>

  const letter: Letter = japaneseAlphabet[alphabetIndex]

  switch (studyingMode){
    case 'HIRA_TO_ROMAJI':
      let hiragana = letter.hiragana 
      break
    default: //SELECTION Defaults here
      x = <ModeSelection setStudyingMode={setStudyingMode}/>
  }

  return (
    <>
      {x}
    </>
  )
}

export default App
