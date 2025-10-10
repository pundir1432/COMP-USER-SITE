import React, { Suspense } from "react";
import { Navigate, useRoutes } from "react-router-dom";
import DefaultLayout from "../helpers/layout/DefaultLayout";
import Root from "./Root";
import PrivateRoute from "./PrivateRoute";
import { Loading } from "../helpers/loading/Loaders";
import NoInternet from "../helpers/network/NoInternet";
import AdminLayout from "../helpers/layout/AdminLayout";

// Lazy imports

//_#_#_#_#_#_#_#_#_#_#_--USER--#_#_#_#_#_#_#_#_#_#_#_#_#_#_

const Home = React.lazy(() => import("../pages/user/home/Home"));
const UserProfile = React.lazy(() => import("../pages/user/profile/Profile"));
const Login = React.lazy(() => import("../pages/user/auth/LoginPage"));
const SignUp = React.lazy(() => import("../pages/user/auth/SignupPage"));
const Participate = React.lazy(() => import("../pages/user/Participate/Participate"));
const MyParticipate = React.lazy(() => import("../pages/user/myParticipate/MyParticipate"));
const About = React.lazy(() => import("../pages/user/about/About"));
const Privacy = React.lazy(() => import("../pages/user/privacy-policy/Privacy"));
const Enquiry = React.lazy(() => import("../pages/user/enquiry/Enquiry"));

//_#_#_#_#_#_#_#_#_#_#_--COURT_OWNER--#_#_#_#_#_#_#_#_#_#_#_#_#_#_
const AdminLogin = React.lazy(() => import("../pages/admin/auth/Login"));
const ResetPassword = React.lazy(() =>
  import("../pages/admin/auth/ResetPassword")
);
const VerifyOtp = React.lazy(() => import("../pages/admin/auth/VerifyOtp"));
const ForgotPassword = React.lazy(() =>
  import("../pages/admin/auth/ForgotPassword")
);

const AdminDashboard = React.lazy(() =>
  import("../pages/admin/dashboard/Dashboard")
);
const AllParticipated = React.lazy(() =>
  import("../pages/admin/participated/AllParticipated")
);
const Applyed = React.lazy(() =>
  import("../pages/admin/participated/applyed/Applyed")
);
const AddParticipated = React.lazy(() =>
  import("../pages/admin/participated/add-participated/AddParticipate")
);

const Profile = React.lazy(() => import("../pages/admin/profile/Profile"));
const CusromerReviews = React.lazy(() =>
  import("../pages/admin/reviews/CustomerReviews")
);
const Payments = React.lazy(() => import("../pages/admin/payments/Payments"));
const SubOwner = React.lazy(() => import("../pages/admin/subOwner/SubOwner"));



// Errors
const UnAuthorized = React.lazy(() => import("../pages/error/UnAuthorized"));
const NotFound = React.lazy(() => import("../pages/error/NotFound"));
// const NoInternet = React.lazy(() => import('../helpers/network/NoInternet'));
const loading = <Loading color={"#3dbe64ff"} />;
const LoadComponent = (Component) => (
  <Suspense fallback={loading}>
    <Component />
  </Suspense>
);

const AllRoutes = () => {

  return useRoutes([
    { path: "/", element: <Root /> },
    { path: "/admin", element: <Navigate to="/admin/login" replace /> },

    //_#_#_#_#_#_#_#_#_#_#_--USER--#_#_#_#_#_#_#_#_#_#_#_#_#_#_

    {
      path: "/",
      element: <DefaultLayout />,
      children: [
        {
          path: "login",
          element: LoadComponent(Login),
        },
          {
          path: "signup",
          element: LoadComponent(SignUp),
        },

        {
          path: "home",
          element: LoadComponent(Home),
        },
        {
          path: "about",
          element: LoadComponent(About),
        },
        {
          path: "privacy",
          element: LoadComponent(Privacy),
        },
        {
          path: "participate",
          element: LoadComponent(Participate),
        },
        {
          path: "my-participate",
          element: LoadComponent(MyParticipate),
        },
          {
          path: "enquiry",
          element: LoadComponent(Enquiry),
        },

        {
          path: "user-profile",
          element: LoadComponent(UserProfile),
        },
        {
          path: "unauthorized",
          element: LoadComponent(UnAuthorized),
        },
        {
          path: "no-internet",
          element: LoadComponent(NoInternet),
        },
        {
          path: "*",
          element: <Navigate to="/not-found" replace />,
        },
        {
          path: "not-found",
          element: LoadComponent(NotFound),
        },
      ],
    },

    //_#_#_#_#_#_#_#_#_#_#_--COURT_OWNER--#_#_#_#_#_#_#_#_#_#_#_#_#_#_

    {
      path: "/admin",
      element: <DefaultLayout />,
      children: [
        {
          path: "login",
          element: LoadComponent(AdminLogin),
        },
        // {
        //   path: "sign-up",
        //   element: LoadComponent(SignUpPage),
        // },
        {
          path: "forgot-password",
          element: LoadComponent(ForgotPassword),
        },
        {
          path: "reset-password",
          element: LoadComponent(ResetPassword),
        },
        {
          path: "verify-otp",
          element: LoadComponent(VerifyOtp),
        },
        {
          path: "no-internet",
          element: LoadComponent(NoInternet),
        },
        {
          element: (
            <PrivateRoute>
              <DefaultLayout />
            </PrivateRoute>
          ),
          children: [


          ],
        },
        {
          element: (
            <PrivateRoute>
              <AdminLayout />
            </PrivateRoute>
          ),
          children: [
            {
              path: "dashboard",
              element: LoadComponent(AdminDashboard),
            },
            {
              path: "all-participated",
              element: LoadComponent(AllParticipated),
            },
              {
              path: "add-participated",
              element: LoadComponent(AddParticipated),
            },
              {
              path: "applyed",
              element: LoadComponent(Applyed),
            },

            {
              path: "profile",
              element: LoadComponent(Profile),
            },
            {
              path: "customer-reviews",
              element: LoadComponent(CusromerReviews),
            },
            {
              path: "payments",
              element: LoadComponent(Payments),
            },
            {
              path: "users",
              element: LoadComponent(SubOwner),
            },
          ],
        },
      ],
    },
  ]);
};

export { AllRoutes };
