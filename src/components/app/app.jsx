import { Layout } from "../Layout/Layout"; 
import { RestaurantTabs } from '../RestaurantTabs/RestaurantTabs';
import { ThemeProvider } from "../theme-provider/theme-provider";
import { AuthContextProvider } from "../Auth-context/auth-context";

export const App = () => {
  return (
    <AuthContextProvider>
      <ThemeProvider>
      <Layout>
        <RestaurantTabs />
    </Layout>
    </ThemeProvider>
    </AuthContextProvider>
    
  );
};