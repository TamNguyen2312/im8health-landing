import { useRoutes } from "react-router";
import MainLayout from "../layouts/MainLayout";

export default function useRouteElements() {
	const routeElements = useRoutes([
		{
			path: "",
			element: <MainLayout />,
			children: [],
		},
	]);
	return routeElements;
}
