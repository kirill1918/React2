import { use } from "react";
import { AuthContext } from "../Auth-context/auth";
import { Button } from "../app/button/button";

import styles from "./auth-button.module.css";

export const AuthButton = () => {
  const { user, login , logout } = use(AuthContext);

  return (
    <div className={styles.root}>
      {user && <div className={styles.userName}>{user.name}</div>}
      <Button onClick={user ? logout : login}>
        {user ? "Logout" : "Login"}
      </Button>
    </div>
  );
};