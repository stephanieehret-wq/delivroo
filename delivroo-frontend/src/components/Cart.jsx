const Cart = ({ cart, addToCart, removeFromCart }) => {
  const subtotal = cart.reduce(
    (acc, element) => acc + element.price * element.quantity,
    0,
  );
  const deliveryFee = 2.5;
  const total = subtotal + deliveryFee;
  return (
    <div className="cart">
      {cart.length === 0 ? (
        <p>Votre panier est vide</p>
      ) : (
        <>
          <button className="cart-validate">Valider mon panier</button>
          <div className="cart-items">
            {cart.map((element) => {
              return (
                <div key={element.id} className="cart-item">
                  <div className="counter">
                    <button onClick={() => removeFromCart(element)}>-</button>
                    <span>{element.quantity}</span>
                    <button onClick={() => addToCart(element)}>+</button>
                  </div>
                  <span className="cart-item-title">{element.title} </span>
                  <span className="cart-item-price">
                    {(element.price * element.quantity).toFixed(2)} €
                  </span>
                </div>
              );
            })}
          </div>
          <div className="cart-bottom">
            <div className="cart-totals">
              <div className="line">
                <span>Frais de livraison</span>
                <span>{deliveryFee.toFixed(2)} € </span>
              </div>
              <div className="line">
                <span>Sous total</span>
                <span>{subtotal.toFixed(2)} € </span>
              </div>
              <div className="line total">
                <span>Total</span>
                <span>{total.toFixed(2)} €</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
