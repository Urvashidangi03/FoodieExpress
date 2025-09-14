import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import UserLogin from '../components/UserLogin';
import UserRegister from '../components/UserRegister';
import PartnerLogin from '../components/PartnerLogin';
import PartnerRegister from '../components/PartnerRegister';
import Home from '../components/general/Home';
import CreateFood from '../components/food-partner/CreateFood';
import Profile from '../components/food-partner/Profile';

const AppRoutes = () => {
  return (
    <Router>
        <Routes>
            <Route path="/user/login" element={<UserLogin />} />
            <Route path="/user/register" element={<UserRegister />} />
            <Route path="/food-partner/login" element={<PartnerLogin />} />
            <Route path="/food-partner/register" element={<PartnerRegister />} />
            <Route path="/" element={<Home />} />
            <Route path="/create-food" element={<CreateFood/>} />
            <Route path="/food-partner/:id" element={<Profile />} />
        </Routes>
    </Router>
  )
}

export default AppRoutes
