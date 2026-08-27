import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Post from './components/Post';
import Footer from './components/Footer';

function App() {
	return (
		<Router>
			<Navbar />
			<div className="container mt-5">
				<Routes>
					<Route path="/" element={<Post />} />
				</Routes>
			</div>
			<div className="container mt-5 mb-5">
				<Footer />
			</div>
		</Router>
	);
}

export default App;