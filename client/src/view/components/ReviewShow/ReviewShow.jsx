import React from 'react'

const ReviewShow = ({review}) => {
    if (!review) return null

    return (
        <div>
            <div>Отзыв: </div>
            <div>Отзыв: {review.text}</div>
            <div>Оценка: {review.rating} из 5</div>
        </div>
    )
}

export default ReviewShow
