import type { ReactNode } from 'react';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import ArticleDetail from './pages/ArticleDetail';
import Login from './pages/Login';
import AdminDashboard from './pages/admin/AdminDashboard';
import ArticlesManagement from './pages/admin/ArticlesManagement';
import ArticleEditor from './pages/admin/ArticleEditor';
import CategoriesManagement from './pages/admin/CategoriesManagement';

export interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Home',
    path: '/',
    element: <Home />,
    visible: false,
  },
  {
    name: 'About',
    path: '/about',
    element: <About />,
    visible: false,
  },
  {
    name: 'Contact',
    path: '/contact',
    element: <Contact />,
    visible: false,
  },
  {
    name: 'Article',
    path: '/article/:slug',
    element: <ArticleDetail />,
    visible: false,
  },
  {
    name: 'Login',
    path: '/login',
    element: <Login />,
    visible: false,
  },
  {
    name: 'Admin Dashboard',
    path: '/admin',
    element: <AdminDashboard />,
    visible: false,
  },
  {
    name: 'Articles Management',
    path: '/admin/articles',
    element: <ArticlesManagement />,
    visible: false,
  },
  {
    name: 'New Article',
    path: '/admin/articles/new',
    element: <ArticleEditor />,
    visible: false,
  },
  {
    name: 'Edit Article',
    path: '/admin/articles/edit/:id',
    element: <ArticleEditor />,
    visible: false,
  },
  {
    name: 'Categories Management',
    path: '/admin/categories',
    element: <CategoriesManagement />,
    visible: false,
  },
];

export default routes;