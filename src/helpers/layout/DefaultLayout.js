import { Outlet, useLocation } from "react-router-dom";
import { useMemo } from "react";
import Navbar from "../../pages/user/header/Navbar";
import { getUserFromSession } from "../api/apiCore";
import Footer from "../../pages/user/footer/Footer";
import FloatingButtons from "../../components/FloatingButtons";

const DefaultLayout = () => {
  const location = useLocation();
    const user = getUserFromSession()

  const excludedPages = useMemo(
    () => ["login", "signup", "verify-otp", "forgot-password", "sign-up", "reset-password", "unauthorized", "no-internet","not-found"],
    []
  );

  const currentPageName = useMemo(() => {
    const path = location.pathname.substring(
      location.pathname.lastIndexOf("/") + 1
    );
    return path.toLowerCase();
  }, [location.pathname]);

  // Should hide for excluded pages or admin routes
  const shouldHideHeaderFooter = useMemo(() => {
    return (
      excludedPages.includes(currentPageName) ||
      location.pathname.toLowerCase().startsWith("/admin")
    );
  }, [currentPageName, excludedPages, location.pathname]);

  return (
    <div>
      {!shouldHideHeaderFooter ? (
        <>
          <Navbar user={user}/>
          <div style={{ overflowX: "hidden"}}>
            <Outlet />
          </div>
          <Footer/>
        </>
      ) : (
        <div style={{ height: "100vh", overflowY: "auto" ,overflowX: "hidden"}}>
          <Outlet />
        </div>)}
      <FloatingButtons />
    </div>
  );
};

export default DefaultLayout;
