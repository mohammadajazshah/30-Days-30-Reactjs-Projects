import React, { useState } from 'react';
import Header from './components/Header';
import Tabs from './components/Tabs/Tabs';
import { tabsData } from './data/tabsData';

export default function App() {
  const [orientation, setOrientation] = useState('horizontal');

  return (
    <main className="app-container">
      <Header
        orientation={orientation}
        onChangeOrientation={setOrientation}
      />

      <Tabs
        items={tabsData}
        defaultActiveIndex={0}
        orientation={orientation}
      />
    </main>
  );
}