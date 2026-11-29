function Badge({ text }) {
  return (
    <span className={text === 'New' ? 'badge badge-new' : 'badge'}>
      {text}
    </span>
  )
}

export default Badge