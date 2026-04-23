import logo from './logo.svg';
import './App.css';
import { supabase } from './config/supabase';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Screens/Home';
import Create from './Screens/Create';
import Update from './Screens/Update';

function App() {
  return <>
    <div>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Create />} />
        <Route path="/:id" element={<Update />} />
      </Routes>
    </BrowserRouter>
    </div>


  </>
}

export default App;
