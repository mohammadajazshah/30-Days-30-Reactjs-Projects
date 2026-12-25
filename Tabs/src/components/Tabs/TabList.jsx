import React, { useRef } from 'react';
import Tab from './Tab';

export default function TabList({
  tabs,
  activeIndex,
  onSelectTab,
  orientation = 'horizontal',
}) {
  const tabRefs = useRef([]);

  const handleKeyDown = (event, index) => {
    const count = tabs.length;
    let nextIndex = null;

    if (orientation === 'horizontal') {
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % count;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + count) % count;
    } else {
      if (event.key === 'ArrowDown') nextIndex = (index + 1) % count;
      if (event.key === 'ArrowUp') nextIndex = (index - 1 + count) % count;
    }

    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = count - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      onSelectTab(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div
      className="tab-list"
      role="tablist"
      aria-orientation={orientation}
    >
      {tabs.map((tab, index) => (
        <Tab
          key={tab.id}
          ref={(el) => (tabRefs.current[index] = el)}
          id={`tab-${tab.id}`}
          panelId={`panel-${tab.id}`}
          label={tab.label}
          icon={tab.icon}
          isActive={index === activeIndex}
          onClick={() => onSelectTab(index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
        />
      ))}
    </div>
  );
}