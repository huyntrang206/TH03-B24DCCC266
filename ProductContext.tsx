import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Product } from './product';

const initialProducts: Product[] = [
  { id: 1, ten: 'iPhone 15', danhMuc: 'Điện tử', gia: 25000000, soLuong: 10, moTa: 'Điện thoại iPhone' },
  { id: 2, ten: 'Áo Thun', danhMuc: 'Quần áo', gia: 150000, soLuong: 50, moTa: 'Áo thun nam' },
  { id: 3, ten: 'Sách React', danhMuc: 'Sách', gia: 120000, soLuong: 25, moTa: 'Sách học React' },
  { id: 4, ten: 'Bánh Oreo', danhMuc: 'Đồ ăn', gia: 25000, soLuong: 100, moTa: 'Bánh oreo' },
  { id: 5, ten: 'MacBook Air', danhMuc: 'Điện tử', gia: 32000000, soLuong: 8, moTa: 'Laptop Apple' },
  { id: 6, ten: 'Quần Jeans', danhMuc: 'Quần áo', gia: 350000, soLuong: 30, moTa: 'Quần jeans' },
  { id: 7, ten: 'Sách TypeScript', danhMuc: 'Sách', gia: 180000, soLuong: 20, moTa: 'Sách TypeScript' },
  { id: 8, ten: 'Kem', danhMuc: 'Đồ ăn', gia: 45000, soLuong: 80, moTa: 'Kem vani' },
  { id: 9, ten: 'AirPods', danhMuc: 'Điện tử', gia: 6500000, soLuong: 15, moTa: 'Tai nghe' },
  { id: 10, ten: 'Áo Khoác', danhMuc: 'Quần áo', gia: 420000, soLuong: 25, moTa: 'Áo khoác nữ' },
];

interface ProductContextType {
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: number) => void;
  getProductById: (id: number) => Product | undefined;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(initialProducts);

  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newId = Math.max(...products.map(p => p.id), 0) + 1;
    const newProduct: Product = { ...productData, id: newId };
    setProducts(prev => [...prev, newProduct]);
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts(prev => 
      prev.map(product => 
        product.id === updatedProduct.id ? updatedProduct : product
      )
    );
  };

  const deleteProduct = (id: number) => {
    setProducts(prev => prev.filter(product => product.id !== id));
  };

  const getProductById = (id: number): Product | undefined => {
    return products.find(product => product.id === id);
  };

  return (
    <ProductContext.Provider value={{
      products,
      addProduct,
      updateProduct,
      deleteProduct,
      getProductById
    }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProduct = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProduct must be used within a ProductProvider');
  }
  return context;
};