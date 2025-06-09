import { BrowserRouter, Routes, Route } from 'react-router';
import { UserLayout } from './components';
import Home from './pages/home';
import { Toaster } from 'sonner';

function App() {
  return (
    <BrowserRouter>
      <Toaster position='top-right' expand={false} />

      <Routes>
        <Route path='/' element={<UserLayout />}>
          <Route index element={<Home />}></Route>
        </Route>
        <Route>{/* Admin Layout */}</Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
