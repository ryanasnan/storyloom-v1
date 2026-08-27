import { Link } from 'react-router-dom';

function Navbar() {
	return (
		<nav className="topnav navbar navbar-expand-lg navbar-light bg-white fixed-top">
			<div className="container">
				<Link className="navbar-brand" to="/"><strong>Mundana</strong></Link>
				<button className="navbar-toggler collapsed" type="button" data-toggle="collapse" data-target="#navbarColor02" aria-controls="navbarColor02" aria-expanded="false" aria-label="Toggle navigation">
					<span className="navbar-toggler-icon"></span>
				</button>
				<div className="navbar-collapse collapse" id="navbarColor02">
					<ul className="navbar-nav mr-auto d-flex align-items-center">
						<li className="nav-item">
							<Link className="nav-link" to="/">Intro <span className="sr-only">(current)</span></Link>
						</li>
						<li className="nav-item">
							<Link className="nav-link" to="/article">Culture</Link>
						</li>
						<li className="nav-item">
							<Link className="nav-link" to="/article">Tech</Link>
						</li>
						<li className="nav-item">
							<Link className="nav-link" to="/article">Politics</Link>
						</li>
						<li className="nav-item">
							<Link className="nav-link" to="/article">Health</Link>
						</li>
						<li className="nav-item">
							<Link className="nav-link" to="/article">Collections</Link>
						</li>
						<li className="nav-item">
							<Link className="nav-link" to="/about">About</Link>
						</li>
						<li className="nav-item">
							<Link className="nav-link" to="/docs">Template <span className="badge badge-secondary">docs</span></Link>
						</li>
					</ul>
					<ul className="navbar-nav ml-auto d-flex align-items-center">
						<li className="nav-item highlight">
							<a className="nav-link" href="https://www.wowthemes.net/mundana-free-html-bootstrap-template/">Get this Theme</a>
						</li>
					</ul>
				</div>
			</div>
		</nav>
	);
}

export default Navbar;