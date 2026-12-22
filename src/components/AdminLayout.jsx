import React, { Suspense, useEffect } from "react";
import { Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

// Wraps every admin page: requires a login, and returns to the login page
// when the session has expired. The server checks the login as well.
const AdminLayout = () => {
	const navigate = useNavigate();
	const { pathname } = useLocation();
	const loggedIn = Boolean(localStorage.getItem("token"));

	useEffect(() => {
		document.body.classList.add("admin");
		const interceptor = axios.interceptors.response.use(undefined, (error) => {
			if (error.response?.status === 401) {
				localStorage.removeItem("token");
				navigate("/admin/login");
			}
			return Promise.reject(error);
		});
		return () => {
			document.body.classList.remove("admin");
			axios.interceptors.response.eject(interceptor);
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	if (!loggedIn && pathname !== "/admin/login") return <Navigate to="/admin/login" replace />;

	return (
		<Suspense fallback={null}>
			<Outlet />
		</Suspense>
	);
};

export default AdminLayout;
