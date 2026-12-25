import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import PostsProvider from './context/PostsProvider.jsx';
import HomePage from './pages/HomePage.jsx';
import PostDetailsPage from './pages/PostDetailsPage.jsx';
import CreatePostPage from './pages/CreatePostPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

function App() {
  return (
    <PostsProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/posts/:id" element={<PostDetailsPage />} />
          <Route path="/new" element={<CreatePostPage />} />
          <Route path="/create" element={<CreatePostPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </PostsProvider>
  );
}

export default App;
