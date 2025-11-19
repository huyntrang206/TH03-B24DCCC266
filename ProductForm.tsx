
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useProduct } from './ProductContext';

interface ProductFormProps {
    isEdit?: boolean;
}
const ProductForm : React.FC<ProductFormProps> = ({isEdit=false}) => {
    const{id} =useParams<{id: string}>();
    const navigate=useNavigate();
    const {addProduct,updateProduct,getProductById}=useProduct();
    const[formData,setFormData] = useState({
        ten:'',
        danhMuc:'',
        gia:'',
        soLuong:'',
        moTa:'',
    });
    
    const [errors,setErrors] =useState<{[key:string]: string}>({});
    useEffect(()=>{
        if (isEdit && id){
            const product =getProductById(parseInt(id));
            if (product){
                setFormData({
                    ten: product.ten,
                    danhMuc: product.danhMuc,
                    gia: product.gia.toString(),
                    soLuong: product.soLuong.toString(),
                    moTa: product.moTa,
                })
            }
        }
    }, [isEdit,id,getProductById]
);
  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.ten.trim()) {
      newErrors.ten = 'Tên sản phẩm là bắt buộc';
    } else if (formData.ten.trim().length < 3) {
      newErrors.ten = 'Tên sản phẩm phải có ít nhất 3 ký tự';
    }

    if (!formData.danhMuc) {
      newErrors.danhMuc = 'Vui lòng chọn danh mục';
    }

    if (!formData.gia || parseFloat(formData.gia) <= 0) {
      newErrors.gia = 'Giá phải là số dương';
    }

    if (!formData.soLuong || parseInt(formData.soLuong) <= 0) {
      newErrors.soLuong = 'Số lượng phải là số nguyên dương';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const productData = {
      ten: formData.ten.trim(),
      danhMuc: formData.danhMuc,
      gia: parseFloat(formData.gia),
      soLuong: parseInt(formData.soLuong),
      moTa: formData.moTa.trim(),
    };

    if (isEdit && id) {
      updateProduct({ ...productData, id: parseInt(id) });
    } else {
      addProduct(productData);
    }

    navigate('/');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto', padding: '20px' }}>
      <h2>{isEdit ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới'}</h2>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label>Tên sản phẩm *</label>
          <input
            type="text"
            name="ten"
            value={formData.ten}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px' }}
          />
          {errors.ten && <div style={{ color: 'red' }}>{errors.ten}</div>}
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Danh mục *</label>
          <select
            name="danhMuc"
            value={formData.danhMuc}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px' }}
          >
            <option value="">Chọn danh mục</option>
            <option value="Điện tử">Điện tử</option>
            <option value="Quần áo">Quần áo</option>
            <option value="Đồ ăn">Đồ ăn</option>
            <option value="Sách">Sách</option>
            <option value="Khác">Khác</option>
          </select>
          {errors.danhMuc && <div style={{ color: 'red' }}>{errors.danhMuc}</div>}
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Giá (VND) *</label>
          <input
            type="number"
            name="gia"
            value={formData.gia}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px' }}
            min="0"
          />
          {errors.gia && <div style={{ color: 'red' }}>{errors.gia}</div>}
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Số lượng *</label>
          <input
            type="number"
            name="soLuong"
            value={formData.soLuong}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px' }}
            min="1"
          />
          {errors.soLuong && <div style={{ color: 'red' }}>{errors.soLuong}</div>}
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Mô tả</label>
          <textarea
            name="moTa"
            value={formData.moTa}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', height: '80px' }}
          />
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button type="submit">
            {isEdit ? 'Cập nhật' : 'Thêm sản phẩm'}
          </button>
          <button type="button" onClick={() => navigate('/')}>
            Hủy
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;
