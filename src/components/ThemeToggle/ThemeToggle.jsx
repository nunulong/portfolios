import React from 'react';
import { Sun, Monitor, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import './ThemeToggle.css';

const THEME_OPTIONS = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'auto', label: 'Auto', icon: Monitor },
  { value: 'dark', label: 'Dark', icon: Moon },
];

const ThemeToggle = ({ showLabels = false }) => {
  const { mode, setThemeMode } = useTheme();

  return (
    <div
      className={`theme-switcher ${showLabels ? 'theme-switcher-labeled' : ''}`}
      role="radiogroup"
      aria-label="Color theme"
    >
      {THEME_OPTIONS.map(({ value, label, icon: Icon }) => {
        const active = mode === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={`${label} theme`}
            title={`${label} mode`}
            onClick={() => setThemeMode(value)}
            className={`theme-option-btn ${active ? 'active' : ''}`}
          >
            <Icon size={14} strokeWidth={2.1} />
            {showLabels && <span>{label}</span>}
          </button>
        );
      })}
    </div>
  );
};

export default ThemeToggle;
