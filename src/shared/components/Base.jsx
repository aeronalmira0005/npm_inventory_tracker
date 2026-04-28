import { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { Outlet } from "react-router-dom";

export default function Base() {
     console.log("BASE LOADED");
  useEffect(() => {
    // Load external scripts like Feather icons
    const featherScript = document.createElement("script");
    featherScript.src = "https://cdn.jsdelivr.net/npm/feather-icons/dist/feather.min.js";
    featherScript.async = true;
    document.body.appendChild(featherScript);
  }, []);

  return (
    <div
      style={{
        width: "100vw",
        minHeight: "100vh",
        backgroundColor: "#FAFAFA",
        overflowY: "auto",
      }}
    >
      <div className="container-fluid overflow-hidden">
        <div className="row vh-100 overflow-auto">
          
          {/* Sidebar */}
          <div
            id="sidemenu"
            className="col-12 col-sm-3 col-xl-2 px-sm-2 px-0 bg-dark d-flex sticky-top"
          >
            <div className="d-flex flex-sm-column flex-row flex-grow-1 align-items-center align-items-sm-start px-3 pt-2 text-white">
              
              <a href="/" className="d-flex align-items-center pb-sm-3 mb-md-0 me-md-auto text-white text-decoration-none">
                <span className="fs-5">
                  I<span className="d-none d-sm-inline">nventory Tracker</span>
                </span>
              </a>

              <ul className="nav nav-pills flex-column mb-auto">

                {/* Users */}
                <li className="nav-item">
                  <a href="#submenu1" data-bs-toggle="collapse" className="nav-link dropdown-toggle text-white">
                    <i className="fa-solid fa-user fa-lg"></i>
                    <span className="ms-1 d-none d-sm-inline ps-3">Users</span>
                  </a>
                  <div className="collapse" id="submenu1">
                    <ul className="nav flex-column ms-3">
                      <li><a href="/register" className="nav-link text-white">Register</a></li>
                      <li><a href="/login" className="nav-link text-white">Get Token</a></li>
                      <li><a href="/refresh-token" className="nav-link text-white">Refresh Token</a></li>
                    </ul>
                  </div>
                </li>

                {/* Products */}
                <li className="nav-item">
                  <a href="#submenu2" data-bs-toggle="collapse" className="nav-link dropdown-toggle text-white">
                    <i className="fa-solid fa-industry"></i>
                    <span className="ms-1 d-none d-sm-inline ps-3">Products</span>
                  </a>
                  <div className="collapse" id="submenu2">
                    <ul className="nav flex-column ms-3">
                      <li><a href="/api/products/" className="nav-link text-white">List Products</a></li>
                    </ul>
                  </div>
                </li>

                {/* Categories */}
                <li className="nav-item">
                  <a href="#submenu3" data-bs-toggle="collapse" className="nav-link dropdown-toggle text-white">
                    <i className="fa-solid fa-layer-group"></i>
                    <span className="ms-1 d-none d-sm-inline ps-3">Categories</span>
                  </a>
                  <div className="collapse" id="submenu3">
                    <ul className="nav flex-column ms-3">
                      <li><a href="/api/categories/" className="nav-link text-white">List Categories</a></li>
                    </ul>
                  </div>
                </li>

                {/* Warehouses */}
                <li className="nav-item">
                  <a href="#submenu4" data-bs-toggle="collapse" className="nav-link dropdown-toggle text-white">
                    <i className="fa-solid fa-warehouse"></i>
                    <span className="ms-1 d-none d-sm-inline ps-3">Warehouses</span>
                  </a>
                  <div className="collapse" id="submenu4">
                    <ul className="nav flex-column ms-3">
                      <li><a href="/api/warehouses/" className="nav-link text-white">List Warehouses</a></li>
                      <li><a href="/api/warehouses/1/inventory/" className="nav-link text-white">Warehouse Inventory</a></li>
                    </ul>
                  </div>
                </li>

              </ul>
            </div>
          </div>

          {/* Main Content */}
          <div className="col p-4">
            <Outlet />
          </div>

        </div>
      </div>
    </div>
  );
}