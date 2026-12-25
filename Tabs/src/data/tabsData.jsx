import React from 'react';
import DashboardIcon from '@mui/icons-material/Dashboard';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import AccessibilityNewIcon from '@mui/icons-material/AccessibilityNew';
import CodeIcon from '@mui/icons-material/Code';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SpeedIcon from '@mui/icons-material/Speed';
import DevicesIcon from '@mui/icons-material/Devices';
import ExtensionIcon from '@mui/icons-material/Extension';

export const tabsData = [
  {
    id: 'overview',
    label: 'Overview',
    icon: <DashboardIcon />,
    content: (
      <div>
        <h2>Clean, Space-Efficient Navigation</h2>
        <p>
          Tabs organize related content into logical views so users can switch
          context instantly without losing their place or reloading the page.
        </p>

        <div className="panel-grid">
          <div className="info-card">
            <h4>
              <SpeedIcon fontSize="small" /> Instant Switching
            </h4>
            <p>
              Driven by React's <code>useState</code> hook for immediate
              conditional rendering.
            </p>
          </div>
          <div className="info-card">
            <h4>
              <DevicesIcon fontSize="small" /> Responsive Layout
            </h4>
            <p>
              Toggle seamlessly between horizontal and vertical orientations
              with mobile fallbacks.
            </p>
          </div>
          <div className="info-card">
            <h4>
              <ExtensionIcon fontSize="small" /> Reusable Props API
            </h4>
            <p>
              Pass any array of labels, Material UI icons, and custom JSX
              panels as props.
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'features',
    label: 'Features',
    icon: <AutoAwesomeIcon />,
    content: (
      <div>
        <h2>Built-In Capabilities</h2>
        <p>
          Designed with modern React fundamentals and CSS3 transitions for a
          smooth user experience.
        </p>

        <ul className="feature-list">
          <li>
            <CheckCircleIcon fontSize="small" />
            <span>Dynamic tab rendering using JavaScript <code>map()</code></span>
          </li>
          <li>
            <CheckCircleIcon fontSize="small" />
            <span>Support for rich content: text, grids, lists, images, and code</span>
          </li>
          <li>
            <CheckCircleIcon fontSize="small" />
            <span>Material UI icon integration with crisp alignment</span>
          </li>
          <li>
            <CheckCircleIcon fontSize="small" />
            <span>Smooth fade-and-slide panel transitions via CSS keyframes</span>
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: 'accessibility',
    label: 'Accessibility',
    icon: <AccessibilityNewIcon />,
    content: (
      <div>
        <h2>Keyboard & Screen Reader Ready</h2>
        <p>
          Built in alignment with the WAI-ARIA Tabs pattern so everyone can
          navigate effortlessly.
        </p>

        <ul className="feature-list">
          <li>
            <CheckCircleIcon fontSize="small" />
            <span>
              Proper semantic roles: <code>tablist</code>, <code>tab</code>, and{' '}
              <code>tabpanel</code>
            </span>
          </li>
          <li>
            <CheckCircleIcon fontSize="small" />
            <span>
              Arrow key navigation: Left/Right in horizontal mode, Up/Down in
              vertical mode
            </span>
          </li>
          <li>
            <CheckCircleIcon fontSize="small" />
            <span>
              <strong>Home</strong> and <strong>End</strong> keys jump directly
              to the first or last tab
            </span>
          </li>
          <li>
            <CheckCircleIcon fontSize="small" />
            <span>Clear focus-visible outlines for keyboard users</span>
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: 'usage',
    label: 'Code Example',
    icon: <CodeIcon />,
    content: (
      <div>
        <h2>Quick Usage Example</h2>
        <p>
          Import the reusable <code>Tabs</code> component and pass your
          configured items array.
        </p>

        <pre className="code-block">
{`import Tabs from './components/Tabs/Tabs';
import { tabsData } from './data/tabsData';

export default function App() {
  return (
    <Tabs
      items={tabsData}
      defaultActiveIndex={0}
      orientation="horizontal"
    />
  );
}`}
        </pre>
      </div>
    ),
  },
];