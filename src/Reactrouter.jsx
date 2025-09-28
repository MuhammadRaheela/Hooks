import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Child from './Child';  // Make sure you have a Child component
import UseEffect from './UseEffect';

const Reactrouter = () => {
  return (
    <>
      <nav>
        <ul>
          <li>
            <Link to="/UseEffect">Use</Link>
            <Link to="/">Child</Link>

          </li>
        </ul>
      </nav>

      <Routes>
        <Route path="/" element={<Child />} />
        <Route path="/UseEffect" element={<UseEffect/>} />
      </Routes>
    </>
  );
};

export default Reactrouter;
