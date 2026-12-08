import React from 'react';
import './App.css';
import { ThemeProvider } from './context/ThemeContext';
import Nav from './components/Nav/Nav';
import Main from './components/Main/Main';
import Footer from './components/Footer/Footer';

const App = () => {
  return (
    <ThemeProvider>
      <div className="app">
        <Nav />
        <Main />
        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default App;
