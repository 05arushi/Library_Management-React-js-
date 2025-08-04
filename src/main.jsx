import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import Home from './Components/Home';
import Profile from './Components/Profile';
import Login from './Components/Login';
import Signup from './Components/Signup.jsx';
import Allotedbooks from './Components/Allotedbooks.jsx';
import Bookrequests from './Components/Bookrequests.jsx';
import Category from './Components/Category.jsx';
import Subject from './Components/Subject.jsx';
import Course from './Components/Course.jsx';
import Semester from './Components/Semester.jsx';
import Student from './Components/Student.jsx';
import Books from './Components/Books.jsx'
import Staff from './Components/Staff.jsx';
import Favbooks from './Components/Favbooks.jsx';
import Issuebook from './Components/Issuebook.jsx';
import ViewRequest from './Components/ViewRequest.jsx';
import Viewnotify from './Components/Viewnotify.jsx';
import Cartpage from './Components/Cartpage.jsx';
import Changepassword from './Components/Changepassword.jsx';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './redux/store';

// Set up routes with nested routing inside App
const router = createBrowserRouter([
  {
    path: '/', 
    element: <Login />, 
  },{
    path: '/signup', 
    element: <Signup />, 
  },
  {
    path: '/changepassword',
    element: <Changepassword/>,
  },
  {
    path: '/app',
    element: <App />, 
    children: [
      { path: '',element: <Home />},
      { path: 'myprofile',element: <Profile />},
      { path:'allotedbooks',element:<Allotedbooks/>},
      { path:'bookrequests',element:<Bookrequests/>},
      { path:'bookcategory',element:<Category/>},
      { path:'booksubject',element:<Subject/>},
      { path:'courses',element:<Course/>},
      { path:'semester',element:<Semester/>},
      { path:'addstudent',element:<Student/>},
      { path:'addbook',element:<Books/>},
      { path:'addstaff',element:<Staff/>},
      { path:'favouritebooks',element:<Favbooks/>},
      { path:'issuedbook',element:<Issuebook/>},
      { path:'requestedbook',element:<ViewRequest/>},
      { path:'viewnotify',element:<Viewnotify/>},
      { path:'viewcartpage',element:<Cartpage/>},
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <RouterProvider router={router} />
      </PersistGate>
    </Provider>
  </StrictMode>
);

// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )
