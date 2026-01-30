import useRouteElements from "./hooks/useRouteElements";

function App() {
	const configRouter = useRouteElements();

	return <div>{configRouter}</div>;
}

export default App;
