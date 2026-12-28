import { useState } from 'react'
import './App.css'

import { lessons } from './lessons'
import LessonList from './components/LessonList/LessonList'
import TypingArea from './components/TypingArea/TypingArea'
import Keyboard from './components/Keyboard/Keyboard'

function App() {
  const [selectedLesson, setSelectedLesson] = useState(null);


  return (
    <main>
      <h1>StreakType</h1>

      {selectedLesson === null ?
        (
          <LessonList lessons={lessons} onPick={setSelectedLesson}></LessonList>
        ) : (
          <>
            <TypingArea lesson={selectedLesson} onBack={() => setSelectedLesson(null)} />
            <Keyboard></Keyboard>
          </>
        )}

    </main>
  )
}

export default App
