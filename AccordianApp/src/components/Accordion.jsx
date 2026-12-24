import React, { useState, useRef } from 'react';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
import UnfoldLessIcon from '@mui/icons-material/UnfoldLess';
import AccordionItem from './AccordionItem';
import './Accordion.css';

const Accordion = ({
  items = [],
  allowMultiple = false,
  defaultOpenIds = [],
  iconVariant = 'chevron',
}) => {
  const [openIds, setOpenIds] = useState(defaultOpenIds);
  const triggerRefs = useRef([]);

  const handleToggle = (id) => {
    setOpenIds((prevOpenIds) => {
      const isCurrentlyOpen = prevOpenIds.includes(id);

      if (allowMultiple) {
        return isCurrentlyOpen
          ? prevOpenIds.filter((itemId) => itemId !== id)
          : [...prevOpenIds, id];
      }

      // Single-open mode
      return isCurrentlyOpen ? [] : [id];
    });
  };

  const handleExpandAll = () => {
    setOpenIds(items.map((item) => item.id));
  };

  const handleCollapseAll = () => {
    setOpenIds([]);
  };

  // Keyboard navigation: ArrowUp, ArrowDown, Home, End
  const handleKeyDown = (event, index) => {
    const total = items.length;
    let targetIndex = null;

    switch (event.key) {
      case 'ArrowDown':
        targetIndex = (index + 1) % total;
        break;
      case 'ArrowUp':
        targetIndex = (index - 1 + total) % total;
        break;
      case 'Home':
        targetIndex = 0;
        break;
      case 'End':
        targetIndex = total - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    triggerRefs.current[targetIndex]?.focus();
  };

  const allExpanded = items.length > 0 && openIds.length === items.length;

  return (
    <div className="accordion-wrapper">
      {allowMultiple && items.length > 0 && (
        <div className="accordion-bulk-actions">
          <button
            type="button"
            className="bulk-action-btn"
            onClick={allExpanded ? handleCollapseAll : handleExpandAll}
          >
            {allExpanded ? (
              <>
                <UnfoldLessIcon fontSize="small" aria-hidden="true" />
                Collapse All
              </>
            ) : (
              <>
                <UnfoldMoreIcon fontSize="small" aria-hidden="true" />
                Expand All
              </>
            )}
          </button>
        </div>
      )}

      <div className="accordion-list">
        {items.map((item, index) => (
          <AccordionItem
            key={item.id}
            id={item.id}
            category={item.category}
            title={item.title}
            content={item.content}
            isOpen={openIds.includes(item.id)}
            iconVariant={iconVariant}
            buttonRef={(el) => {
              triggerRefs.current[index] = el;
            }}
            onToggle={() => handleToggle(item.id)}
            onKeyDown={(e) => handleKeyDown(e, index)}
          />
        ))}
      </div>
    </div>
  );
};

export default Accordion;