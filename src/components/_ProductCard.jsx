// rafceと入力後タブキーを押すと、そのファイルがフォーカスされます。
import React from 'react'

const ProductCard = ({ productName, price, stock }) => {
  return (
    <div>
     <p>{productName}</p>
     <p>{price}円</p> 
     <p>{stock}個</p>
     <StockBadge stock={stock} />
    </div>
  );
};

const StockBadge = ({ stock }) => {
  const n = Number(stock);
  if (n === 0) return <span>品切れ</span>;  
  if (n <= 3) return <span>残りわずか</span>;
  return <span>残り{n}個</span>;
  
};

export default ProductCard;
