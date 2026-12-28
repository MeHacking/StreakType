import './LessonList.css'

export default function LessonList( {lessons, onPick} ) {

    return (
        <div className='lesson-list'>
            {lessons.map((lesson) => (
                <button className='lesson-button' key={lesson.id} onClick={() => onPick(lesson)}>
                    {lesson.title}
                </button>
            ))}
        </div>
    )
}