import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { Root } from './components/Root';
import { Home } from './components/Home';
import { CaseStudy } from './components/CaseStudy';
import { Studio } from './components/Studio';
import { Contact } from './components/Contact';
import { NotFound } from './components/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      {
        path: '/',
        Component: Root,
        children: [
          { index: true, Component: Home },
          { path: 'work', Component: Home },
          { path: 'work/:id', Component: CaseStudy },
          { path: 'studio', Component: Studio },
          { path: 'contact', Component: Contact },
          { path: '*', Component: NotFound },
        ],
      },
    ],
  },
]);
