import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./layouts/layout";
import HomePage from "./pages/HomePage";
import AuthCallbackPage from "./pages/AuthCallbackPage";
import UserProfilePage from "./pages/UserProfilePage";
import ProtectedRoute from "./auth/ProtectedRoute";
import ManageRestaurantPage from "./pages/ManageRestaurantPage";

const AppRoutes = () => {
    return(
        <Routes>
          {/* AppRoutes.tsx decides which page to show, Layout.tsx provides the shared structure, and HomePage.tsx supplies the page-specific content. */}
          <Route
            path="/"
            element={
                <Layout showHero={true}>
                    <HomePage />
                </Layout>
            } 
          />
          <Route path="/auth-callback" element={<AuthCallbackPage />} />

          <Route element={<ProtectedRoute />}>
            <Route
                path="/user-profile"
                element={
                    <Layout showHero={false}>
                        <UserProfilePage />
                    </Layout>
                }
            />
            <Route
                path="/manage-restaurant"
                element={
                    <Layout showHero={false}>
                        <ManageRestaurantPage />
                    </Layout>
                }
            />
          </Route>
          
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
    )
}

export default AppRoutes