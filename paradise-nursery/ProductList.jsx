import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, selectCartCount } from './CartSlice.jsx';
import CartItem from './CartItem.jsx';

const plant = (id, name, price, description) => ({ id, name, price, description, image: `${import.meta.env.BASE_URL}images/${id}.svg` });
export const plantsArray = [
  { category: 'Air Purifying Plants', plants: [
    plant('snake-plant','Snake Plant',15,'Tall, architectural leaves; easy to care for.'),
    plant('spider-plant','Spider Plant',12,'Graceful arching foliage with striped leaves.'),
    plant('peace-lily','Peace Lily',18,'Glossy leaves and elegant white blooms.'),
    plant('pothos','Golden Pothos',14,'Trailing vines with heart-shaped foliage.'),
    plant('rubber-plant','Rubber Plant',24,'Bold, glossy leaves for bright rooms.'),
    plant('zz-plant','ZZ Plant',22,'A resilient plant with shiny green leaves.')
  ]},
  { category: 'Aromatic Plants', plants: [
    plant('lavender','Lavender',20,'Soft purple flowers and a calming fragrance.'),
    plant('rosemary','Rosemary',13,'Fragrant needle-like foliage.'),
    plant('mint','Mint',10,'Fresh scented leaves for your kitchen.'),
    plant('basil','Basil',11,'Aromatic green leaves for sunny windows.'),
    plant('lemon-balm','Lemon Balm',12,'Delicate foliage with a citrus scent.'),
    plant('jasmine','Jasmine',25,'Sweetly scented white flowers.')
  ]},
  { category: 'Succulents and Easy-care Plants', plants: [
    plant('aloe','Aloe Vera',16,'Fleshy pointed leaves and a sculptural form.'),
    plant('echeveria','Echeveria',14,'A compact rosette of pastel leaves.'),
    plant('jade','Jade Plant',19,'Rounded fleshy leaves on branching stems.'),
    plant('haworthia','Haworthia',13,'Compact striped succulent for small spaces.'),
    plant('cactus','Golden Barrel Cactus',17,'A rounded cactus with golden spines.'),
    plant('sedum','Burro’s Tail Sedum',21,'Trailing stems with bead-like leaves.')
  ]}
];

export function Navbar({ page, navigate }) {
  const totalQuantity = useSelector(selectCartCount);
  return <header className="navbar">
    <button className="nav-brand" onClick={() => navigate('home')}><span aria-hidden="true">✳</span><span>Paradise Nursery<small>Where green meets serenity</small></span></button>
    <nav aria-label="Main navigation">
      <button className={page === 'home' ? 'active' : ''} onClick={() => navigate('home')}>Home</button>
      <button className={page === 'plants' ? 'active' : ''} onClick={() => navigate('plants')}>Plants</button>
      <button className={page === 'cart' ? 'active cart-link' : 'cart-link'} onClick={() => navigate('cart')} aria-label={`Cart, ${totalQuantity} items`}>
        <svg width="29" height="29" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 3h3l3 13h11l3-9H6"/><circle cx="9" cy="21" r="1"/><circle cx="18" cy="21" r="1"/></svg>Cart <span className="cart-count" aria-live="polite">{totalQuantity}</span>
      </button>
    </nav>
  </header>;
}
export default function ProductList({ page, navigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const handleAddToCart = plant => dispatch(addItem(plant));
  return <><Navbar page={page} navigate={navigate} />
    {page === 'cart' ? <CartItem onContinueShopping={() => navigate('plants')} /> :
      <main className="catalog">
        <div className="section-heading"><p className="eyebrow">The greenhouse collection</p><h1>Find your perfect plant</h1><p>Discover 18 beautiful plants across three curated collections.</p></div>
        {plantsArray.map(group => <section className="plant-category" key={group.category}>
          <h2>{group.category}</h2>
          <div className="product-grid">{group.plants.map(plant => {
            const added = cartItems.some(item => item.id === plant.id);
            return <article className="product-card" key={plant.id}>
              <img src={plant.image} alt={plant.name} loading="lazy" width="320" height="240" />
              <div className="product-info"><h3>{plant.name}</h3><p>{plant.description}</p><div className="product-bottom"><strong>${plant.price.toFixed(2)}</strong><button className="primary-button" disabled={added} onClick={() => handleAddToCart(plant)}>{added ? 'Added to Cart' : 'Add to Cart'}</button></div></div>
            </article>;
          })}</div>
        </section>)}
      </main>}
    <footer>Paradise Nursery · A little greener, every day.</footer>
  </>;
}
