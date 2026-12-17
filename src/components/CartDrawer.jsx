import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  Trash2,
  Utensils,
  X,
} from 'lucide-react'

const initialCheckout = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
}

function formatPrice(amount) {
  return `Rs. ${amount.toLocaleString('en-PK')}`
}

function CartDrawer({
  cartItems,
  onClose,
  onOrderConfirmed,
  onQuantityChange,
  onRemove,
}) {
  const [screen, setScreen] = useState('cart')
  const [checkout, setCheckout] = useState(initialCheckout)
  const [removedItem, setRemovedItem] = useState('')
  const [confirmedOrder, setConfirmedOrder] = useState(null)
  const panelRef = useRef(null)
  const closeButtonRef = useRef(null)
  const orderReference = useId()

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const itemCount = cartItems.reduce((count, item) => count + item.quantity, 0)

  useEffect(() => {
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      previousFocus?.focus?.()
    }
  }, [])

  function handleDialogKeyDown(event) {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
      return
    }

    if (event.key !== 'Tab') return

    const focusable = panelRef.current?.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled])',
    )
    if (!focusable?.length) return

    const first = focusable[0]
    const last = focusable[focusable.length - 1]

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  function handleRemove(item) {
    setRemovedItem(`${item.name} removed from your bag.`)
    onRemove(item.id)
  }

  function handleCheckoutChange(event) {
    const { name, value } = event.target
    setCheckout((current) => ({ ...current, [name]: value }))
  }

  function handleCheckoutSubmit(event) {
    event.preventDefault()
    if (!cartItems.length) {
      setScreen('cart')
      return
    }

    setConfirmedOrder({
      reference: `FDY-${orderReference.replace(/[^a-zA-Z0-9]/g, '').toUpperCase()}`,
      customerName: checkout.fullName,
      items: cartItems.map((item) => ({ ...item })),
      total,
    })
    onOrderConfirmed()
    setScreen('success')
  }

  function handleContinueShopping() {
    onClose()
  }

  return createPortal(
    <div
      className="cart-drawer__backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      role="presentation"
    >
      <aside
        ref={panelRef}
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        onKeyDown={handleDialogKeyDown}
      >
        <header className="cart-drawer__header">
          <div>
            <span className="cart-drawer__eyebrow">FOODIFY · A TASTE OF LUXURY</span>
            <h2 id="cart-drawer-title">
              {screen === 'cart' ? 'YOUR SHOPPING BAG' : screen === 'checkout' ? 'YOUR DETAILS' : 'ORDER CONFIRMED'}
            </h2>
            {screen === 'cart' && (
              <p>{itemCount} {itemCount === 1 ? 'carefully chosen item' : 'carefully chosen items'}</p>
            )}
          </div>
          <button
            ref={closeButtonRef}
            className="cart-drawer__close"
            type="button"
            aria-label="Close shopping bag"
            onClick={onClose}
          >
            <X size={19} aria-hidden="true" />
          </button>
        </header>

        {screen === 'cart' && (
          cartItems.length === 0 ? (
            <div className="cart-drawer__empty">
              <div className="cart-drawer__empty-icon">
                <Utensils size={31} strokeWidth={1.25} aria-hidden="true" />
              </div>
              {removedItem && (
                <p className="cart-drawer__feedback" role="status" aria-live="polite">
                  <CheckCircle2 size={15} aria-hidden="true" /> {removedItem}
                </p>
              )}
              <span className="cart-drawer__eyebrow">A place at the table</span>
              <h3>Your bag is waiting for something delicious.</h3>
              <p>Explore the menu and discover a new favourite, made with care in our kitchen.</p>
              <a className="button cart-drawer__primary" href="#menu" onClick={handleContinueShopping}>
                Explore menu <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          ) : (
            <>
              <div className="cart-drawer__body">
                {removedItem && (
                  <p className="cart-drawer__feedback" role="status" aria-live="polite">
                    <CheckCircle2 size={15} aria-hidden="true" /> {removedItem}
                  </p>
                )}
                <ul className="cart-drawer__items">
                  {cartItems.map((item) => (
                    <li className="cart-item" key={item.id}>
                      <img src={item.image} alt={item.imageAlt} />
                      <div className="cart-item__details">
                        <span className="cart-item__category">{item.category}</span>
                        <h3>{item.name}</h3>
                        <p className="cart-item__unit-price">{formatPrice(item.price)} <span>each</span></p>
                        <div className="cart-item__controls">
                          <div className="cart-item__quantity" aria-label={`${item.name} quantity`}>
                            <button
                              type="button"
                              aria-label={`Decrease ${item.name} quantity`}
                              disabled={item.quantity <= 1}
                              onClick={() => onQuantityChange(item.id, item.quantity - 1)}
                            >
                              <Minus size={13} aria-hidden="true" />
                            </button>
                            <span aria-live="polite">{item.quantity}</span>
                            <button
                              type="button"
                              aria-label={`Increase ${item.name} quantity`}
                              onClick={() => onQuantityChange(item.id, item.quantity + 1)}
                            >
                              <Plus size={13} aria-hidden="true" />
                            </button>
                          </div>
                          <button
                            className="cart-item__remove"
                            type="button"
                            aria-label={`Remove ${item.name} from bag`}
                            onClick={() => handleRemove(item)}
                          >
                            <Trash2 size={14} aria-hidden="true" /> Remove
                          </button>
                        </div>
                      </div>
                      <strong className="cart-item__subtotal">{formatPrice(item.price * item.quantity)}</strong>
                    </li>
                  ))}
                </ul>
              </div>
              <footer className="cart-drawer__footer">
                <div className="cart-drawer__total-row">
                  <span>Subtotal</span><strong>{formatPrice(total)}</strong>
                </div>
                <div className="cart-drawer__total-row cart-drawer__total-row--grand">
                  <span>Order total</span><strong>{formatPrice(total)}</strong>
                </div>
                <button className="button cart-drawer__primary" type="button" onClick={() => setScreen('checkout')}>
                  Continue to checkout <ArrowRight size={15} aria-hidden="true" />
                </button>
                <p className="cart-drawer__note">Order confirmation is a frontend demonstration. No payment is processed.</p>
              </footer>
            </>
          )
        )}

        {screen === 'checkout' && (
          <>
            <div className="cart-drawer__body cart-drawer__checkout-body">
              <button className="cart-drawer__back" type="button" onClick={() => setScreen('cart')}>
                <ArrowLeft size={14} aria-hidden="true" /> Back to your bag
              </button>
              <form className="cart-checkout" onSubmit={handleCheckoutSubmit}>
                <p className="cart-checkout__intro">A few details, and we’ll have your order ready to confirm.</p>
                <div className="cart-checkout__fields">
                  <label className="cart-checkout__field" htmlFor="checkout-full-name">
                    Full name
                    <input
                      id="checkout-full-name"
                      autoComplete="name"
                      name="fullName"
                      value={checkout.fullName}
                      onChange={handleCheckoutChange}
                      placeholder="Your full name"
                      required
                    />
                  </label>
                  <label className="cart-checkout__field" htmlFor="checkout-email">
                    Email address
                    <input
                      id="checkout-email"
                      autoComplete="email"
                      name="email"
                      type="email"
                      value={checkout.email}
                      onChange={handleCheckoutChange}
                      placeholder="you@example.com"
                      required
                    />
                  </label>
                  <label className="cart-checkout__field" htmlFor="checkout-phone">
                    Phone number
                    <input
                      id="checkout-phone"
                      autoComplete="tel"
                      name="phone"
                      type="tel"
                      value={checkout.phone}
                      onChange={handleCheckoutChange}
                      placeholder="+92 300 000 0000"
                      required
                    />
                  </label>
                  <label className="cart-checkout__field" htmlFor="checkout-address">
                    Delivery address
                    <textarea
                      id="checkout-address"
                      autoComplete="street-address"
                      name="address"
                      value={checkout.address}
                      onChange={handleCheckoutChange}
                      placeholder="Street, area, city"
                      rows="3"
                      required
                    />
                  </label>
                </div>

                <div className="cart-checkout__summary">
                  <h3>Order summary</h3>
                  <ul>
                    {cartItems.map((item) => (
                      <li key={item.id}>
                        <span>{item.name} <small>× {item.quantity}</small></span>
                        <strong>{formatPrice(item.price * item.quantity)}</strong>
                      </li>
                    ))}
                  </ul>
                  <div className="cart-drawer__total-row cart-drawer__total-row--grand">
                    <span>Order total</span><strong>{formatPrice(total)}</strong>
                  </div>
                </div>
                <p className="cart-drawer__note">This demo does not send an order to a restaurant or process payment.</p>
                <button className="button cart-drawer__primary" type="submit">
                  Confirm order <ArrowRight size={15} aria-hidden="true" />
                </button>
              </form>
            </div>
          </>
        )}

        {screen === 'success' && confirmedOrder && (
          <>
            <div className="cart-drawer__body cart-drawer__success">
              <div className="cart-drawer__success-icon">
                <CheckCircle2 size={34} strokeWidth={1.4} aria-hidden="true" />
              </div>
              <span className="cart-drawer__eyebrow">A lovely choice, {confirmedOrder.customerName}</span>
              <h3>Thank you for choosing FOODIFY.</h3>
              <p className="cart-drawer__reference">Order reference <strong>{confirmedOrder.reference}</strong></p>
              <ul className="cart-checkout__success-items">
                {confirmedOrder.items.map((item) => (
                  <li key={item.id}>
                    <span>{item.name} <small>× {item.quantity}</small></span>
                    <strong>{formatPrice(item.price * item.quantity)}</strong>
                  </li>
                ))}
              </ul>
              <div className="cart-drawer__total-row cart-drawer__total-row--grand">
                <span>Order total</span><strong>{formatPrice(confirmedOrder.total)}</strong>
              </div>
              <p className="cart-drawer__note">This is a frontend confirmation only; no order or payment was sent.</p>
            </div>
            <footer className="cart-drawer__footer">
              <a className="button cart-drawer__primary" href="#menu" onClick={handleContinueShopping}>
                Continue shopping <ArrowRight size={15} aria-hidden="true" />
              </a>
            </footer>
          </>
        )}
      </aside>
    </div>,
    document.body,
  )
}

export default CartDrawer
