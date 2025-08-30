import React from 'react'
import SearchBar from '../components/products/SearchBar';
import { useState } from 'react';

const SearchResults = () => {
  const [results, setResults] = useState([]);
  return (
    <div>
    <SearchBar setResults={setResults} results={results} />
    </div>
  )
}

export default SearchResults