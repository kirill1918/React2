import { Layout } from "../Layout/Layout"; 
import { RestaurantTabs } from '../RestaurantTabs/RestaurantTabs';
import { ThemeProvider } from "../theme-provider/theme-provider";
import { AuthContextProvider } from "../Auth-context/auth-context";
import { ReduxProvider } from "../redux-provider/redux-provider";
import { Cart } from "../cart/cart";

export const App = () => {
  return (
    <ReduxProvider>
    <AuthContextProvider>
      <ThemeProvider>
      <Layout>
        <RestaurantTabs />
        <Cart/>
    </Layout>
    </ThemeProvider>
    </AuthContextProvider>
    </ReduxProvider>
    
  );
};