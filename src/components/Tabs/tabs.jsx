import { RestaurantTabContainer } from '../RestaurantTabs/RestaurantTabContainer'
import styles from './tabs.module.css'
export const Tabs = ({ restaurantIds, onSelect }) => {
  return (
    <div className={styles.tabs}>
      {restaurantIds.map((id) => (
        <RestaurantTabContainer
          key={id}
          id={id}
          onClick={onSelect}
        />
      ))}
    </div>
  );
};