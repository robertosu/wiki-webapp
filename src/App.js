import React from 'react';
import { BrowserRouter as Router, Route, Link, Routes } from 'react-router-dom';
import ArticleList from './components/ArticleList';
import NewArticle from './components/NewArticle';

function App() {
  return (
    <Router>
      <div>
        <nav>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/new-article">New Article</Link>
            </li>
          </ul>
        </nav>

        <Routes>
          <Route path="/" element={<ArticleList />} />
          <Route path="/new-article" element={<NewArticle />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;