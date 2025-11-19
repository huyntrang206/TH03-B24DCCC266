import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProduct } from './ProductContext';

const ProductDetail: React.FC=() =>{
    const{id} =useParams<{id:string}>();
    const navigate= useNavigate();
    const{getProductById} =useProduct();
    const product = id ? getProductById(parseInt(id)) : undefined;

    if(!product) {
        return (
            <div style={{padding:"20px"}}>
                <h2>Sản phẩm không tồn tại</h2>
                <button onClick={()=>navigate('/')}>
                    Quay về trang chủ
                </button>
            </div>
        );
    }
    const formatPrice =(price:number):string=>{
        return price.toLocaleString("vi-VN") + " đ";
    }
    return (
        <div style={{padding:"20px",maxWidth:"600px",margin:"0 auto"}}>
            <div style={{display:"flex",justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h1>Chi tiết sản phẩm</h1>
                <button onClick={()=>navigate("/")}>
                    Quay lại
                </button>
            </div>

            <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px'}}>
                <h2>{product.ten}</h2>
                <p><strong>Danh mục:</strong> {product.danhMuc}</p>
                <p><strong>Giá:</strong> {formatPrice(product.gia)}</p>
                <p><strong>Số lượng:</strong> {product.soLuong}</p>
                <p><strong>Mô tả:</strong> {product.moTa}</p>                
            </div>
            <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
                <button onClick={() => navigate(`/edit/${product.id}`)}>
                    Chỉnh sửa
                </button>
                <button onClick={() => navigate('/')}>
                    Danh sách sản phẩm
                </button>
            </div>           
        </div>
    )
}
export default ProductDetail;