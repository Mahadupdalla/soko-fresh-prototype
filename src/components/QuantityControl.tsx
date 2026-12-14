interface Props {
  productName: string
  quantity: number
  onAdd: () => void
  onRemove: () => void
}

/** "Add" when the product is not in the basket, otherwise − 2 + buttons. */
function QuantityControl({ productName, quantity, onAdd, onRemove }: Props) {
  if (quantity === 0) {
    return (
      <button type="button" className="button button-small" onClick={onAdd}>
        Add<span className="visually-hidden"> {productName}</span>
      </button>
    )
  }

  return (
    <div className="quantity">
      <button
        type="button"
        className="quantity-button"
        onClick={onRemove}
        aria-label={`One less ${productName}`}
      >
        −
      </button>
      <span className="quantity-number" aria-label={`${quantity} in basket`}>
        {quantity}
      </span>
      <button
        type="button"
        className="quantity-button"
        onClick={onAdd}
        aria-label={`One more ${productName}`}
      >
        +
      </button>
    </div>
  )
}

export default QuantityControl
