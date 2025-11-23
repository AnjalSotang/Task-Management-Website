import React from 'react'
import Navbar from '../components/User/Navbar'
import Footer from '../components/User/Footer'
import { ErrorBoundary } from "react-error-boundary";

const MainLayout = ({ children }) => {
  return (
    <>
      <Navbar />
      <ErrorBoundary fallback={<div>Something went wrong in this page</div>}>
        {children}
      </ErrorBoundary>
      <Footer />
    </>
  );
};

export default MainLayout
