function Badge({ text }) {
  let className = 'badge'
  if (text === 'New') className = 'badge badge-new'
  if (text === 'Sold out') className = 'badge badge-soldout'

  return <span className={className}>{text}</span>
}

export default Badge