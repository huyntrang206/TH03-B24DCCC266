import React from 'react';
interface SearchBarProps {
    searchTerm : string;
    onSearchChange: (value:string)=>void;
    selectedCategory:string;
    onCategoryChange: (category:string)=>void;
}
const SearchBar: React.FC<SearchBarProps> = ({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
}) => {
  const categories = ['Tất cả', 'Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

  return (
    <div style={{ marginBottom: '20px', padding: '16px', border: '1px solid #ccc' }}>
      <div style={{ marginBottom: '10px' }}>
        <input
          type="text"
          placeholder="Tìm kiếm sản phẩm..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          style={{ padding: '8px', width: '300px' }}
        />
      </div>
      
      <div>
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          style={{ padding: '8px' }}
        >
          {categories.map(category => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default SearchBar;