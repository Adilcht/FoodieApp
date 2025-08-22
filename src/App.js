
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import 'bootstrap/dist/css/bootstrap.min.css';
 import MyNavbar from './components/Navbar';
import MyHome from './components/Home';
import MyFooter from './components/Footer';
import TousRestaurants from './components/tous-les-restaus';
import RestaurantMenu from './components/RestaurantMenu';


function App() {
  return (
    <Provider store={store}>
      <Router>
        <MyNavbar />
        <Routes>
          <Route path='/' element={<MyHome />} />
          <Route path='/tous-les-restaus' element={<TousRestaurants />} />
          <Route path='/restaurant/:id/menu' element={<RestaurantMenu />} />
        </Routes>
        <MyFooter />
      </Router>
    </Provider>
  );
}

export default App;
