import React from 'react';
import { Product } from './product';
import { useNavigate } from 'react-router-dom';

interface ProductCardProps {
    product: Product;
    onDelete: (id: number) => void;
}
const ProductCard: React.FC<ProductCardProps>=({product,onDelete}) => {
    const navigate = useNavigate();
    const formatPrice = (price: number): string => {
        return price.toLocaleString("vi-VN") + " đ";
    };
  return (
    <div style={{ border: '1px solid #ccc', padding: '16px', margin: '8px', borderRadius: '8px' }}>
      <h3>{product.ten}</h3>
      <p>Danh mục: {product.danhMuc}</p>
      <p>Giá: {formatPrice(product.gia)}</p>
      <p>Số lượng: {product.soLuong}</p>
      <p>Mô tả: {product.moTa}</p>
      
      <div style={{ marginTop: '12px' }}>
        <button onClick={() => navigate(`/products/${product.id}`)}>Xem</button>
        <button onClick={() => navigate(`/edit/${product.id}`)}>Sửa</button>
        <button onClick={() => {
          if (window.confirm(`Xóa sản phẩm ${product.ten}?`)) {
            onDelete(product.id);
          }
        }}>Xóa</button>
      </div>
    </div>
  );
};

export default ProductCard;