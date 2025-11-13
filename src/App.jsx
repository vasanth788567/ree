import Header from './components/Header';
import ProductList from './components/ProductList';
import React from 'react' // ← missing causes this exact error

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <ProductList />
    </div>
  );
}

export default App;
