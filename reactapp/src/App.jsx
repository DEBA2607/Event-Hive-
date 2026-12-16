import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Landing from './Components/Landing';
import Login from './Components/Login'; 
import Signup from './Components/Signup';
import HomePage from './Components/HomePage';
import ViewEvent from './OrganizerComponents/ViewEvent';
import EventForm from './OrganizerComponents/EventForm';
import ViewEventDetails from './AttendeeComponents/ViewEventDetails';
import PrivateRoute from './Components/PrivateRoute';
import ErrorPage from './Components/ErrorPage';
import AdminHome from './AdminComponents/AdminHome';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>

        
        <Route path='/' element={<Landing />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} /> 

        
<Route
  path="admin"
  element={
    <PrivateRoute allowedRole="admin">
      <AdminHome role="admin"/>
    </PrivateRoute>
  }
/>

        <Route
          path='/home/attendee'
          element={
            <PrivateRoute allowedRole="attendee">
              <HomePage role="attendee" />
            </PrivateRoute>
          }
        />

        <Route
          path='/eventattendee'
          element={
            <PrivateRoute allowedRole="attendee">
              <ViewEventDetails />
            </PrivateRoute>
          }
        />

        
        <Route
          path='/home/organizer'
          element={
            <PrivateRoute allowedRole="organizer">
              <HomePage role="organizer" />
            </PrivateRoute>
          }
        />

        <Route
          path='/eventdetails'
          element={
            <PrivateRoute allowedRole="organizer">
              <ViewEvent />
            </PrivateRoute>
          }
        />

        <Route
          path='/eventForm/addevents'
          element={
            <PrivateRoute allowedRole="organizer">
              <EventForm mode="add" />
            </PrivateRoute>
          }
        />

        <Route
          path='/eventForm/editForm/:id?'
          element={
            <PrivateRoute allowedRole="organizer">
              <EventForm mode="edit" />
            </PrivateRoute>
          }
        />

      
        <Route path="*" element={<ErrorPage />} />

      </Routes>
    </BrowserRouter>
  );
};

export default App;
