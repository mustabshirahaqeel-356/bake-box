function Rating({ rating }) {
  return (
    <span className="rating">
      {'★'.repeat(rating)}
      {'☆'.repeat(5 - rating)}
    </span>
  )
}

export default Rating