import React, { useState } from 'react';
import TabList from './TabList';
import TabPanel from './TabPanel';
import './Tabs.css';

export default function Tabs({
  items = [],
  defaultActiveIndex = 0,
  orientation = 'horizontal',
}) {
  const [activeIndex, setActiveIndex] = useState(defaultActiveIndex);

  if (!items.length) return null;

  return (
    <section className={`tabs-wrapper ${orientation}`}>
      <TabList
        tabs={items}
        activeIndex={activeIndex}
        onSelectTab={setActiveIndex}
        orientation={orientation}
      />

      <div className="tab-panels">
        {items.map((tab, index) => (
          <TabPanel
            key={tab.id}
            id={`panel-${tab.id}`}
            tabId={`tab-${tab.id}`}
            isActive={index === activeIndex}
          >
            {tab.content}
          </TabPanel>
        ))}
      </div>
    </section>
  );
}