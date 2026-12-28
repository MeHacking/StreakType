import './Keyboard.css';
import { ROWS } from '../../rows';
import { useEffect, useState } from 'react';

export default function Keyboard() {
    const [pressed, setPressed] = useState([]);

    useEffect(() => {
        function handleKeyDown(e) {
            setPressed(prev => prev.includes(e.code) ? prev : [...prev, e.code])
        }

        function handleKeyUp(e) {
            setPressed(prev => prev.filter(code => code !== e.code))
        }

        function handleBlur() {
            setPressed([])
        }

        window.addEventListener('keydown', handleKeyDown)
        window.addEventListener('keyup', handleKeyUp)
        window.addEventListener('blur', handleBlur)

        return () => {
            window.removeEventListener('keydown', handleKeyDown)
            window.removeEventListener('keyup', handleKeyUp)
            window.removeEventListener('blur', handleBlur)
        }
    }, [])

    function getClass(code) {
        if (pressed.includes(code)) {
            return 'key pressed'
        } else {
            return 'key'
        }
        
    }

    return (
        <div className="keyboard">
            {ROWS.map((row, rowIndex) => (
                <div className="keyboard-row" key={rowIndex}>
                    {row.map((item) => (
                        <div className={getClass(item.code)} key={item.code}>
                            {item.label}
                        </div>
                    ))}
                </div>
            ))}
        </div>
    )
}