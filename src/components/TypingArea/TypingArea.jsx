import { useState } from 'react';
import './TypingArea.css';

export default function TypingArea({ lesson, onBack }) {
    const [sentenceIndex, setSentenceIndex] = useState(0);
    const [typed, setTyped] = useState('');

    const finished = sentenceIndex >= lesson.sentences.length;
    const sentence = finished ? '' : lesson.sentences[sentenceIndex];

    function handleChange(e) {
        const next = e.target.value

        if (next === sentence) {
            setSentenceIndex(sentenceIndex + 1)
            setTyped('')
        } else {
            setTyped(next)
        }
    }

    function getClass(index) {
        if (index >= typed.length) return 'pending'
        return typed[index] === sentence[index] ? 'correct' : 'wrong'
    }

    return (
        <div>
            <h2>{lesson.title}</h2>

            {finished ? (
                <p>Lesson complete!</p>
            ) : (
                <>
                    <p className="sentence">
                        {sentence.split('').map((char, index) => (
                            <span key={index} className={getClass(index)}>
                                {char}
                            </span>
                        ))}
                    </p>

                    <input
                        className="typing-input"
                        value={typed}
                        onChange={handleChange}
                        maxLength={sentence.length}
                        autoFocus
                    />
                </>
            )}

            <button onClick={onBack}>Back</button>
        </div>
    )
}