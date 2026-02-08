
import React from 'react';

interface QuantitySelectorProps {
  quantity: number;
  onQuantityChange: (newQuantity: number) => void;
  stock: number;
}

const QuantitySelector: React.FC<QuantitySelectorProps> = ({ quantity, onQuantityChange, stock }) => {
  const handleDecrement = () => {
    onQuantityChange(Math.max(1, quantity - 1));
  };

  const handleIncrement = () => {
    onQuantityChange(Math.min(stock, quantity + 1));
  };

  return (
    <div className="flex items-center border border-gray-300 rounded-md">
      <button
        onClick={handleDecrement}
        className="px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-l-md transition-colors disabled:opacity-50"
        disabled={quantity <= 1}
      >
        -
      </button>
      <span className="px-4 py-2 font-semibold text-gray-800 bg-white border-l border-r">{quantity}</span>
      <button
        onClick={handleIncrement}
        className="px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-r-md transition-colors disabled:opacity-50"
        disabled={quantity >= stock}
      >
        +
      </button>
    </div>
  );
};

export default QuantitySelector;
