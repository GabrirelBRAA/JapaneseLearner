import { useState, type MouseEventHandler, JSX } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

interface Letter {
  romaji: string;
  hiragana: string;
  katakana: string;
}

const japaneseAlphabet: Letter[] = [
  { romaji: "a", hiragana: "あ", katakana: "a" },
  { romaji: "i", hiragana: "い", katakana: "i" },
  { romaji: "u", hiragana: "う", katakana: "u" },
  { romaji: "e", hiragana: "え", katakana: "e" },
  { romaji: "o", hiragana: "お", katakana: "o" },
];

type StudyingMode =
  | "SELECTION"
  | "HIRA_TO_ROMAJI"
  | "ROMAJI_TO_HIRA"
  | "KATA_TO_ROMAJI"
  | "ROMAJI_TO_KATA";

type SortingMode = "RANDOM" | "SEQUENTIAL";

function LetterCard({ letter }: { letter: string }) {
  return <div className="letter-card">{letter}</div>;
}

function RightArrow() {
  return (
    <div className="arrow">
      <div className="line"></div>
      <div className="point"></div>
    </div>
  );
}

function LetterGuessingBlock({
  questionString,
  answerString,
  getNewLetter,
}: {
  questionString: string;
  answerString: string;
  getNewLetter: () => void;
}) {
  const [showAnswer, setShowAnswer] = useState<boolean>(false);

  const handleShowAnswer = () => {
    setShowAnswer((prev) => !prev);
  };

  return (
    <div className="letter-guessing-block-container">
      <div className="letter-guessing-block">
        <LetterCard letter={questionString} />
        {showAnswer ? <RightArrow /> : null}
        {showAnswer ? <LetterCard letter={answerString} /> : null}
      </div>
      <button className="show-answer-button" onClick={handleShowAnswer}>
        Show answer
      </button>
      <button className="next-button" onClick={getNewLetter}>
        Next
      </button>
    </div>
  );
}

function ModeSelection({
  setStudyingMode,
}: {
  setStudyingMode: React.Dispatch<React.SetStateAction<StudyingMode>>;
}) {
  const handleSetStudyingMode = (mode: StudyingMode) => {
    return () => setStudyingMode(mode);
  };

  return (
    <>
      <button onClick={handleSetStudyingMode("HIRA_TO_ROMAJI")}>
        Hiragana to Romaji
      </button>
      <button onClick={handleSetStudyingMode("ROMAJI_TO_HIRA")}>
        Romaji to Hiragana
      </button>
      <button onClick={handleSetStudyingMode("HIRA_TO_ROMAJI")}>
        Katakana to Romaji
      </button>
      <button onClick={handleSetStudyingMode("HIRA_TO_ROMAJI")}>
        Romaji to Katakana
      </button>
    </>
  );
}

interface LetterSorterState {
  sortingMode: SortingMode;
  index: number;
}

function useLettersSorter(
  alphabet: Letter[],
  initialIndex: number
): [
  LetterSorterState,
  React.Dispatch<React.SetStateAction<LetterSorterState>>,
  () => void
] {
  const [state, setState] = useState<LetterSorterState>({
    sortingMode: "SEQUENTIAL",
    index: initialIndex,
  });

  const getNewLetter = () => {
    let index = state.index;

    switch (state.sortingMode) {
      case "SEQUENTIAL":
        index += 1;
        if (index >= alphabet.length) {
          index = 0;
        }
        break;

      case "RANDOM":
        while (index == state.index) {
          index = Math.floor(Math.random() * alphabet.length);
        }
    }
    setState({ ...state, index: index });
  };

  return [state, setState, getNewLetter];
}

function App() {
  const [studyingMode, setStudyingMode] = useState<StudyingMode>("SELECTION");
  const [state, setState, getNewLetter] = useLettersSorter(japaneseAlphabet, 0);
  let x: JSX.Element = <>Selected</>;

  const goToSelectionMode = () => {
    setState({ ...state, index: 0 });
    setStudyingMode("SELECTION");
  };

  const letter: Letter = japaneseAlphabet[state.index];

  switch (studyingMode) {
    case "HIRA_TO_ROMAJI":
      {
        const hiragana = letter.hiragana;
        const romaji = letter.romaji;
        x = (
          <LetterGuessingBlock
            key={hiragana}
            questionString={hiragana}
            answerString={romaji}
            getNewLetter={getNewLetter}
          />
        );
      }
      break;
    case "ROMAJI_TO_HIRA":
      {
        const romaji = letter.romaji;
        const hiragana = letter.hiragana;
        x = (
          <LetterGuessingBlock
            key={romaji}
            questionString={romaji}
            answerString={hiragana}
            getNewLetter={getNewLetter}
          />
        );
      }
      break;
    default: //SELECTION Defaults here
      x = <ModeSelection setStudyingMode={setStudyingMode} />;
  }

  return (
    <>
      {x}
      {studyingMode != "SELECTION" ? (
        <div className="additional-options-container">
          <button onClick={goToSelectionMode}>Select new mode</button>
          <div className="switch-container">
            <label className="switch">
              <input
                onChange={(e) => {
                  const value = e.target.checked;
                  if (value){
                    setState({...state, sortingMode: 'RANDOM'})
                  } else {
                    setState({...state, sortingMode: 'SEQUENTIAL'})
                  }
                }}
                checked={state.sortingMode == 'RANDOM'}
                type="checkbox"
              />
              <span className="slider round"></span>
            </label>
            Random sort?
          </div>
        </div>
      ) : null}
    </>
  );
}

export default App;
