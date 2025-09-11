function InventoryItem(
  {
    name,
    type,
    quantity = 0,
    price = 0,
  } /* TODO: Take the props. Set defaults to the quantity. */
) {
  const lowStockThreshold = 5;
  const valueThreshhold = 500;

  const totalValue = price * quantity;

  return (
    <div>
      <h2>
        {name} ({type})
      </h2>
      {quantity < lowStockThreshold && (
        <Message>
          <p>
            <span>⚠️</span>Low in Stock! {quantity} remained.
          </p>
        </Message>
      )}
      {totalValue > valueThreshhold && (
        <Message>
          <p>
            <span>💰</span> High Value - keep close eyes on!!p
          </p>
        </Message>
      )}
    </div>
  );
}
