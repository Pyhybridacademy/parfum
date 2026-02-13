const { useState, useEffect } = React;

const App = () => {
    const currentPath = useHashRouter();
    
    let Component = HomePage;
    if (currentPath === '/shop') Component = ShopPage;
    else if (currentPath.startsWith('/perfume/')) Component = PerfumeDetailPage;
    else if (currentPath.startsWith('/order-success/')) Component = OrderSuccessPage;
    else if (currentPath.startsWith('/track')) Component = TrackOrderPage;
    
    return (
        <>
            <Navbar />
            <Component />
            <FloatingHelpWidget />
            
            <footer className="bg-gradient-to-t from-amber-100 to-transparent border-t border-amber-200/50 py-12">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <p className="playfair text-2xl gradient-text mb-2">Élysée Parfums</p>
                    <p className="text-gray-600">© 2024 All rights reserved.</p>
                </div>
            </footer>
        </>
    );
};

// Render
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);