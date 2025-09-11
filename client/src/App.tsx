import { Routes, Route, useNavigate } from 'react-router-dom';
import PrivateRoute from './components/PrivateRoute';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Layout from './components/Layout';
import Users from './pages/Users';
import ProfileEdit from './pages/ProfileEdit';
import CreditTopUp from './pages/CreditTopUp/CreditTopUp';

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />

      <Route element={<PrivateRoute />}>
        <Route element={<Layout />}>
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/credit' element={<CreditTopUp />} />
          <Route path='/users' element={<Users />} />
          <Route path="/profile/edit" element={<ProfileEdit />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
