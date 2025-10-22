import React, { useEffect } from "react";
import helpers from "utils/helpers";

function LogoutPage() {
  useEffect(() => {
    helpers.userLogout();
  }, []);
  return <></>;
}

export default LogoutPage;
