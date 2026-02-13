const Navbar = () => {
    const [scrolled, setScrolled] = React.useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
    
    React.useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    
    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'navbar-glass py-4' : 'bg-transparent py-6'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    <Link to="/" className="text-2xl sm:text-3xl playfair font-bold gradient-text hover:scale-105 transition-transform">
                        Élysée Parfums
                    </Link>
                    
                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/" className="text-gray-800 hover:text-amber-600 transition font-medium">Home</Link>
                        <Link to="/shop" className="text-gray-800 hover:text-amber-600 transition font-medium">Collection</Link>
                        <Link to="/track" className="text-gray-800 hover:text-amber-600 transition font-medium">Track Order</Link>
                        <button className="glass-morphism px-6 py-2.5 rounded-full text-gray-800 hover-glow transition font-medium">
                            Contact
                        </button>
                    </div>
                    
                    <button 
                        className="md:hidden text-gray-800 p-2"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {mobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>
                
                {mobileMenuOpen && (
                    <div className="md:hidden mt-6 glass-morphism rounded-2xl p-6 space-y-4">
                        <Link to="/" className="block text-gray-800 hover:text-amber-600 transition py-2" onClick={() => setMobileMenuOpen(false)}>Home</Link>
                        <Link to="/shop" className="block text-gray-800 hover:text-amber-600 transition py-2" onClick={() => setMobileMenuOpen(false)}>Collection</Link>
                        <Link to="/track" className="block text-gray-800 hover:text-amber-600 transition py-2" onClick={() => setMobileMenuOpen(false)}>Track Order</Link>
                    </div>
                )}
            </div>
        </nav>
    );
};
