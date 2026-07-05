import { Package, Pencil, ShoppingCart, Heart } from "lucide-react";
import styles from "./ProductCard.module.css";
import PriceTag from "./PriceTag";
import CategoryTag from "./CategoryTag";
import StatusBadge from "./StatusBadge";

function ProductCard({ name, price, stock, category }) {
  return (
    <div className={styles.card}>
      <h2 className={styles.name}>
        <Package size={18} /> {name}
      </h2>
      {category && <CategoryTag label={category} />}
      <PriceTag price={price} />
      <p className={styles.stock}>
        <ShoppingCart /> <StatusBadge stock={stock} />
      </p>

      <button className={styles.button}>
        <Heart />
        <Pencil size={15} /> 編集
      </button>
    </div>
  );
}

export default ProductCard;