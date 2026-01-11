import { useState, useEffect } from 'react';

export interface Product {
  id: string;
  title: string;
  price: number;
  currency: string;
  category: string;
  image: string;
  description: string;
  merchant: string;
  rating: number;
  reviews: number;
  features: string[];
  affiliateLink: string;
}

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/products');
      if (response.ok) {
        const data = await response.json();
        setProducts(data.products);
      } else {
        setError('Failed to fetch products');
      }
    } catch (err) {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  const getProductById = (id: string) => {
    return products.find(p => p.id === id);
  };

  return {
    products,
    loading,
    error,
    refetch: fetchProducts,
    getProductById,
  };
}