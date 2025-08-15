import { useEffect, useState } from "react";
import viteLogo from "/vite.svg";
import reactLogo from "./assets/react.svg";
import "./App.css";
import init, { hello_world } from "wasm-bindings";
import wasmUrl from "wasm-bindings/wasm_bindings_bg.wasm?url";

function App() {
	const [initialized, setInitialized] = useState(false);
	useEffect(() => {
		init(wasmUrl).then(() => {
			console.log("WASM module initialized");
			setInitialized(true);
		});
	}, []);

	function handleHello(): void {
		alert(hello_world());
	}

	if (!initialized) {
		return <div>Loading...</div>;
	}

	return (
		<>
			<div className="logo-section">
				<a href="https://vite.dev" target="_blank" rel="noopener">
					<img src={viteLogo} className="logo" alt="Vite logo" />
				</a>
				<a href="https://react.dev" target="_blank" rel="noopener">
					<img src={reactLogo} className="logo react" alt="React logo" />
				</a>
			</div>

			<h1>React + Rust WebAssembly Template</h1>
			<p className="subtitle">
				Modern template with Vite, React 19, and Rust WebAssembly
			</p>

			<main className="main-content">
				<button onClick={handleHello} type="button">
					Hello_world()
				</button>
			</main>

			<footer className="footer">
				<p>
					Built with <a href="https://vitejs.dev">Vite</a> +
					<a href="https://react.dev"> React</a> +
					<a href="https://www.rust-lang.org"> Rust</a> +
					<a href="https://webassembly.org"> WebAssembly</a>
				</p>
				<p>
					Edit <code>src/App.tsx</code> and save to test HMR
				</p>
			</footer>
		</>
	);
}

export default App;
