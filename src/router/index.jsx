// src/router/index.jsx
import { Outlet, BrowserRouter, Routes, Route } from 'react-router-dom';
import App from '../App';
import PostDetail from '../PostDetail';
import NotFoundPage from '../NotFoundPage';
import Parent from '../Lifting';

function Layout() {
  return (
    <div>
      <header>공통 헤더</header>
      <main>
        <Outlet /> {/* 자식 라우트가 여기에 렌더링돼요 */}
      </main>
      <footer>공통 푸터</footer>
    </div>
  );
}

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<App />} />
          <Route path="/post/:id" element={<PostDetail />} />
          <Route path="/lifting" element={<Parent />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
