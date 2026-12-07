import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./layouts/layout";
import HomePage from "./pages/HomePage";
import AuthCallbackPage from "./pages/AuthCallbackPage";

const AppRoutes = () => {
    return(
        <Routes>
          {/* AppRoutes.tsx decides which page to show, Layout.tsx provides the shared structure, and HomePage.tsx supplies the page-specific content. */}
          <Route path="/" element={<Layout><HomePage /></Layout>} />
          <Route path="/auth-callback" element={<AuthCallbackPage />} />
          <Route path="/user-profile" element={<span>User Profile Page</span>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
    )
}

export default AppRoutes