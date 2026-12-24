import React, { useState } from 'react';
import ViewAgendaOutlinedIcon from '@mui/icons-material/ViewAgendaOutlined';
import LayersOutlinedIcon from '@mui/icons-material/LayersOutlined';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import Accordion from './components/Accordion';
import { accordionItemsData } from './data/accordionData';
import './App.css';

function App() {
  const [allowMultiple, setAllowMultiple] = useState(false);
  const [iconVariant, setIconVariant] = useState('chevron');

  return (
    <main className="app-container">
      <header className="app-header">
        <div className="brand-pill">
          <ViewAgendaOutlinedIcon fontSize="small" aria-hidden="true" />
          <span>Expandable Content UI</span>
        </div>
        <h1>Accordion Component</h1>
        <p className="subtitle">
          A clean, accessible, and responsive React accordion supporting
          single-open and multi-open modes with smooth CSS Grid transitions.
        </p>
      </header>

      <section className="controls-bar" aria-label="Accordion configuration">
        <div className="control-group">
          <span className="control-label">Behavior Mode</span>
          <div className="segmented-control">
            <button
              type="button"
              className={`segment-btn ${!allowMultiple ? 'active' : ''}`}
              onClick={() => setAllowMultiple(false)}
              aria-pressed={!allowMultiple}
            >
              <ViewAgendaOutlinedIcon fontSize="small" aria-hidden="true" />
              Single Open
            </button>
            <button
              type="button"
              className={`segment-btn ${allowMultiple ? 'active' : ''}`}
              onClick={() => setAllowMultiple(true)}
              aria-pressed={allowMultiple}
            >
              <LayersOutlinedIcon fontSize="small" aria-hidden="true" />
              Multiple Open
            </button>
          </div>
        </div>

        <div className="control-group">
          <span className="control-label">Icon Style</span>
          <div className="segmented-control">
            <button
              type="button"
              className={`segment-btn ${
                iconVariant === 'chevron' ? 'active' : ''
              }`}
              onClick={() => setIconVariant('chevron')}
              aria-pressed={iconVariant === 'chevron'}
            >
              <KeyboardArrowDownIcon fontSize="small" aria-hidden="true" />
              Chevron
            </button>
            <button
              type="button"
              className={`segment-btn ${
                iconVariant === 'plus-minus' ? 'active' : ''
              }`}
              onClick={() => setIconVariant('plus-minus')}
              aria-pressed={iconVariant === 'plus-minus'}
            >
              <AddCircleOutlineIcon fontSize="small" aria-hidden="true" />
              Plus / Minus
            </button>
          </div>
        </div>
      </section>

      <section className="accordion-section">
        <Accordion
          key={allowMultiple ? 'multi' : 'single'}
          items={accordionItemsData}
          allowMultiple={allowMultiple}
          defaultOpenIds={['react-fundamentals']}
          iconVariant={iconVariant}
        />
      </section>

      {/* <footer className="app-footer">
        <p>
          Tip: Focus any accordion header and press <kbd>↑</kbd> <kbd>↓</kbd>{' '}
          <kbd>Home</kbd> or <kbd>End</kbd> to navigate with your keyboard.
        </p>
      </footer> */}
    </main>
  );
}

export default App;