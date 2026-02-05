import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
	const { cart } = useContext(CartContext);
	const { user, logout } = useContext(AuthContext);

	const cartCount = cart.reduce((s, p) => s + (p.qty || 0), 0);

	return (
		<header className="sticky top-0 z-50 w-full border-b border-[#e7e3cf] dark:border-[#3d3a2a] bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
			<div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between">
				<div className="flex items-center gap-10">
					<div className="flex items-center gap-2 cursor-pointer">
						<div className="size-8 bg-primary rounded-lg flex items-center justify-center text-background-dark">
							<span className="material-symbols-outlined font-bold">local_florist</span>
						</div>
						<Link to="/" className="text-xl font-extrabold tracking-tight">
							Elysian<span className="text-primary">Hub</span>
						</Link>
					</div>

					<nav className="hidden lg:flex items-center gap-6">
						<a className="text-sm font-semibold hover:text-primary transition-colors" href="#">Flowers</a>
						<Link to="/products" className="text-sm font-semibold hover:text-primary transition-colors">Artisans</Link>
						<a className="text-sm font-semibold hover:text-primary transition-colors" href="#">Photography</a>
						<a className="text-sm font-semibold hover:text-primary transition-colors" href="#">Decorators</a>
						<a className="text-sm font-semibold hover:text-primary transition-colors" href="#">Planners</a>
					</nav>
				</div>

				<div className="flex items-center gap-4">
					<div className="hidden md:flex items-center bg-[#f3f1e7] dark:bg-[#3d3a2a] rounded-lg px-3 py-1.5 border border-transparent focus-within:border-primary">
						<span className="material-symbols-outlined text-sm text-[#9a8d4c]">search</span>
						<input className="bg-transparent border-none focus:ring-0 text-sm w-48 placeholder:text-[#9a8d4c]" placeholder="Search services..." type="text" />
					</div>

					<Link to="/cart" className="p-2 hover:bg-primary/10 rounded-full transition-colors relative">
						<span className="material-symbols-outlined">shopping_cart</span>
						{cartCount > 0 && (
							<span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">{cartCount}</span>
						)}
					</Link>

					{user ? (
						<div className="flex items-center gap-3">
							<span className="hidden sm:inline text-sm font-medium">{user.email}</span>
							<button className="bg-primary text-background-dark px-4 py-2 rounded-lg font-bold text-sm hover:brightness-105 transition-all" onClick={logout}>
								Logout
							</button>
						</div>
					) : (
						<Link to="/login" className="bg-primary text-background-dark px-5 py-2 rounded-lg font-bold text-sm hover:brightness-105 transition-all">
							Login
						</Link>
					)}
				</div>
			</div>
		</header>
	);
}
