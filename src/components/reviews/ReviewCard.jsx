import Avatar from './Avatar.jsx'
import Rating from './Rating.jsx'

function ReviewCard({ name, rating, comment }) {
  return (
    <article className="review">
      <Avatar />
      <div className="review-body">
        <div className="review-top">
          <strong className="reviewer">{name}</strong>
          <Rating rating={rating} />
        </div>
        <p className="comment">{comment}</p>
      </div>
    </article>
  )
}

export default ReviewCard