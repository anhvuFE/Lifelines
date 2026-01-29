import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { routesConfig } from './routesConfig';

const router = createBrowserRouter(routesConfig);

export const AppRouter: React.FC = () => {
  return <RouterProvider router={router} />;
};
