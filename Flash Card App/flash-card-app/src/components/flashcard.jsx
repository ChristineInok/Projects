import { useState } from 'react';

export default function FlashCard({ flashcard, handleFlip }) {
    const [isFlipped, setIsFlipped] = useState(false);

   
    const handleCardClick = () => {
        setIsFlipped(prev => !prev);

        if (!isFlipped) {
            handleFlip();
        }
    };

    return (
        <div className="flashcard" onClick={handleCardClick}>

            <div className={`flashcard-inner ${isFlipped ? 'flipped' : ''}`}>

               
                <div className="flashcard-front">
                    <p>{flashcard.question}</p>
                </div>

               
                <div className="flashcard-back">
                    <p>{flashcard.answer}</p>
                </div>

            </div>

        </div>
    );
}