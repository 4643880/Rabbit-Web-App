import { BrowserRouter, Routes, Route } from 'react-router';
import { Toaster } from 'sonner';
import Home from './pages/home';
import { UserLayout } from './components';
import Login from './pages/login';

function App() {
  return (
    <BrowserRouter>
      <Toaster position='top-right' expand={false} />
      <Routes>
        <Route path='/' element={<UserLayout />}>
          <Route index element={<Home />}></Route>
          <Route path={'login'} element={<Login />}></Route>
        </Route>
        <Route>{/* Admin Layout */}</Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
