import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../Home/Home';
import About from '../About/About';
import Projects from '../Projects/Projects';
import Skills from '../Skills/Skills';
import Blog from '../Blog/Blog';
import Contact from '../Contact/Contact';
import Page404 from '../Page404/Page404';

const Main = () => {
  return (
    <main className="main-content">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolios" element={<Home />} />
        <Route path="/portfolios/projects" element={<Projects />} />
        <Route path="/portfolios/skills" element={<Skills />} />
        <Route path="/portfolios/about" element={<About />} />
        <Route path="/portfolios/blog" element={<Blog />} />
        <Route path="/portfolios/contact" element={<Contact />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Page404 />} />
      </Routes>
    </main>
  );
};

export default Main;
