import React from "react";
import { Link } from "react-router-dom";

const PageNotFound = () => {
  return (
    <div className="notfound-container">
      <img
        src="https://cdn-icons-png.flaticon.com/512/2748/2748558.png"
        alt="404 illustration"
        className="notfound-image animate-fade"
      />
      <h1 className="animate-bounce">404</h1>
      <p className="animate-fade-delay">الصفحة غير موجودة أو تم نقلها</p>
      <Link to="/" className="home-link">
        العودة للصفحة الرئيسية
      </Link>
    </div>
  );
};

export default React.memo(PageNotFound);
