
import React from 'react';
import ProductCardSkeleton from './ProductCardSkeleton';

interface SkeletonLoaderProps {
  count: number;
}

const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({ count }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
};

export default SkeletonLoader;
