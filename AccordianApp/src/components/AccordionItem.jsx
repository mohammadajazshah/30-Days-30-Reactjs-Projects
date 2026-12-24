import React from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import './AccordionItem.css';

const AccordionItem = ({
  id,
  title,
  category,
  content,
  isOpen,
  onToggle,
  onKeyDown,
  buttonRef,
  iconVariant = 'chevron',
}) => {
  const headerId = `accordion-header-${id}`;
  const panelId = `accordion-panel-${id}`;

  const renderIcon = () => {
    if (iconVariant === 'plus-minus') {
      return isOpen ? (
        <RemoveIcon className="accordion-icon" aria-hidden="true" />
      ) : (
        <AddIcon className="accordion-icon" aria-hidden="true" />
      );
    }

    return (
      <ExpandMoreIcon
        className={`accordion-icon accordion-chevron ${isOpen ? 'rotated' : ''}`}
        aria-hidden="true"
      />
    );
  };

  return (
    <div className={`accordion-item ${isOpen ? 'is-open' : ''}`}>
      <h3 className="accordion-heading">
        <button
          ref={buttonRef}
          id={headerId}
          type="button"
          className="accordion-trigger"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          onKeyDown={onKeyDown}
        >
          <span className="accordion-title-group">
            {category && <span className="accordion-badge">{category}</span>}
            <span className="accordion-title">{title}</span>
          </span>
          <span className="accordion-icon-wrapper">{renderIcon()}</span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={headerId}
        className={`accordion-panel ${isOpen ? 'expanded' : ''}`}
      >
        <div className="accordion-panel-inner">
          <div className="accordion-content">
            {typeof content === 'string' ? <p>{content}</p> : content}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccordionItem;