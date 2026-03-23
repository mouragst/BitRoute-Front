import type { Route } from '@/types/Route';
import { lazy } from 'react';

const Home = lazy(() => import('@/pages/Home'));
const Content = lazy(() => import('@/pages/Content'));
const FAQ = lazy(() => import('@/pages/FAQ'));
const API = lazy(() => import('@/pages/API'));
const Login = lazy(() => import('@/pages/Login'));
const Register = lazy(() => import('@/pages/Register'));
const NotFound = lazy(() => import('@/pages/NotFound'));

export const routes: Route[] = [
  {
    path: '/',
    component: Home,
    exact: true,
  },
  {
    path: '/faq',
    component: FAQ,
  },
  {
    path: '/api',
    component: API,
  },
  {
    path: '/login',
    component: Login,
  },
  {
    path: '/register',
    component: Register,
  },
  {
    path: '/:shortlink',
    component: Content,
  },
  {
    path: '*',
    component: NotFound,
  },
];
