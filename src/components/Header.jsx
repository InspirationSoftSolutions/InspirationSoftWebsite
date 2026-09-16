import React from 'react';
import { headertransparentlogo,headerlogo } from './data';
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
  return (
    <nav className="navbar navbar-expand-lg fixed-top glass-nav" aria-label="Primary navigation">
      <div className="container">
        <button className="navbar-brand brand-button" onClick={() => go('home')}>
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
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="mainNav">
          <div className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            {nav.map(item => <a key={item} className="nav-link" href={`#${item}`}>{item}</a>)}
          </div>
        </div>
      </div>
    </nav>
  );
}
