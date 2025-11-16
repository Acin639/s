
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import MoviePage from './components/MoviePage';

export default function App() {
  return (
    <div>
      <header className="header">
        <h2>GOOJARA.to</h2>
        <input placeholder="Search..." />
      </header>
      <MoviePage />
    </div>
  );
}
