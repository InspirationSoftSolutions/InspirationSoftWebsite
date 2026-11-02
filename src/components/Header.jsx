import React, { useEffect, useRef, useState } from 'react';
import { headertransparentlogo } from './data';
import {
  FaMinus,
  FaMoon,
  FaPlus,
  FaSun,
  FaVolumeHigh,
  FaVolumeXmark
} from 'react-icons/fa6';

export default function Header({ go, onToggleTheme, onChangeFont, onResetFont, onToggleVoice, activeTheme, voiceOn }) {
  const nav = ['services', 'solutions', 'process', 'technologies', 'contact'];
  const [menuOpen, setMenuOpen] = useState(false);
  const [productMenuOpen, setProductMenuOpen] = useState(false);
  const productMenuRef = useRef(null);

  useEffect(() => {
    if (!productMenuOpen) return undefined;

    const closeOnOutsideClick = event => {
      if (!productMenuRef.current?.contains(event.target)) setProductMenuOpen(false);
    };

    document.addEventListener('pointerdown', closeOnOutsideClick);
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick);
  }, [productMenuOpen]);

  const handleProductMenuKeyDown = event => {
    if (event.key === 'Escape') {
      setProductMenuOpen(false);
      productMenuRef.current?.querySelector('button')?.focus();
    }
  };

  return (
    <nav className="navbar navbar-expand-lg fixed-top glass-nav" aria-label="Primary navigation">
      <div className="container">
        <button className="navbar-brand brand-button" onClick={() => { setMenuOpen(false); go('home'); }}>
          <img className="header-logo-full" src={headertransparentlogo} alt="Inspiration Soft Solutions" width="1100" height="227" />
        </button>
        <div className="header-controls">
          <button 
            className="header-control-btn" 
            type="button" 
            onClick={onToggleTheme} 
            title={activeTheme === 'light' ? 'Dark Mode' : 'Light Mode'} 
            aria-label={activeTheme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {activeTheme === 'light' ? <FaMoon aria-hidden="true" /> : <FaSun aria-hidden="true" />}
          </button>
          <button 
            className="header-control-btn" 
            type="button" 
            onClick={() => onChangeFont('increase')} 
            title="Increase Text Size" 
            aria-label="Increase text size"
          >
            <span className="text-size-label">A<sup>+</sup></span>
          </button>
          <button 
            className="header-control-btn" 
            type="button" 
            onClick={() => onChangeFont('decrease')} 
            title="Decrease Text Size" 
            aria-label="Decrease text size"
          >
            <span className="text-size-label">A<sup>−</sup></span>
          </button>
          <button 
            className="header-control-btn" 
            type="button" 
            onClick={onToggleVoice} 
            title={voiceOn ? 'Stop Narration' : 'Start Narration'} 
            aria-label={voiceOn ? 'Stop voice narration' : 'Start voice narration'}
          >
            {voiceOn ? <FaVolumeXmark aria-hidden="true" /> : <FaVolumeHigh aria-hidden="true" />}
          </button>
        </div>
        <button className="navbar-toggler" type="button" aria-controls="mainNav" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen(open => !open)}>
          <span className="navbar-toggler-icon" />
        </button>
        <div className={`collapse navbar-collapse${menuOpen ? ' show' : ''}`} id="mainNav">
          <div className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
          <div
            className={`product-nav-item${productMenuOpen ? ' is-open' : ''}`}
            ref={productMenuRef}
            onKeyDown={handleProductMenuKeyDown}
          >
            <button
              className="nav-link product-menu-toggle"
              type="button"
              aria-haspopup="true"
              aria-expanded={productMenuOpen}
              aria-controls="product-submenu"
              onClick={() => setProductMenuOpen(open => !open)}
            >
              Product
            </button>
            <div className="product-submenu" id="product-submenu">
              <a
                className="product-submenu-link"
                href="#inspicare"
                onClick={() => {
                  setProductMenuOpen(false);
                  setMenuOpen(false);
                }}
              >
                InspiCare
              </a>
            </div>
          </div>
          {nav.map(item => <a key={item} className="nav-link" href={`#${item}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
        </div>
        </div>
      </div>
    </nav>
  );
}
