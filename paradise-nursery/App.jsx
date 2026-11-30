import React, { useState } from 'react';
import AboutUs from './AboutUs.jsx';
import ProductList from './ProductList.jsx';
import './App.css';

export default function App() {
  const [page, setPage] = useState('home');
  const navigate = next => { setPage(next); window.scrollTo(0, 0); };
  return page === 'home' ? (
    <main className="landing-page">
      <section className="landing-intro">
        <div className="brand-mark" aria-hidden="true">✳</div>
        <p className="eyebrow">A greener everyday</p>
        <h1>Paradise Nursery</h1>
        <p className="tagline">Where green meets serenity.</p>
        <button className="primary-button" onClick={() => navigate('plants')}>Get Started</button>
      </section>
      <AboutUs />
    </main>
  ) : <ProductList page={page} navigate={navigate} />;
}
