const ShopPage = () => {
    const [perfumes, setPerfumes] = React.useState([]);
    const [brands, setBrands] = React.useState([]);
    const [selectedBrand, setSelectedBrand] = React.useState('all');
    const [loading, setLoading] = React.useState(true);
    
    React.useEffect(() => {
        Promise.all([
            api.get('perfumes/'),
            api.get('brands/')
        ]).then(([perfumesRes, brandsRes]) => {
            setPerfumes(perfumesRes.data || []);
            setBrands(brandsRes.data || []);
        }).finally(() => setLoading(false));
    }, []);
    
    const filteredPerfumes = selectedBrand === 'all' 
        ? perfumes 
        : perfumes.filter(p => p.brand_name === selectedBrand);
    
    return (
        <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white pt-32 pb-20 px-4 sm:px-6 lg:px-8">
            <FloatingParticles />
            
            <div className="max-w-7xl mx-auto relative z-10">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12 gap-6">
                    <div>
                        <h1 className="playfair text-4xl sm:text-5xl font-bold gradient-text mb-2">Our Collection</h1>
                        <p className="text-gray-600">Discover {filteredPerfumes.length} exquisite fragrances</p>
                    </div>
                    
                    <select 
                        className="glass-morphism px-6 py-3 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                        value={selectedBrand}
                        onChange={e => setSelectedBrand(e.target.value)}
                    >
                        <option value="all">All Brands</option>
                        {brands.map(brand => (
                            <option key={brand.id} value={brand.name}>{brand.name}</option>
                        ))}
                    </select>
                </div>
                
                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="loading-spinner"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {filteredPerfumes.map((perfume, index) => (
                            <div 
                                key={perfume.id} 
                                className="product-grid-item glass-morphism rounded-3xl overflow-hidden hover-glow"
                            >
                                <div className="h-72 flex items-center justify-center p-8 bg-gradient-to-br from-amber-100/30 to-rose-100/30">
                                    {perfume.image ? (
                                        <img 
                                            src={perfume.image} 
                                            alt={perfume.name}
                                            className="max-h-full max-w-full object-contain filter drop-shadow-2xl"
                                        />
                                    ) : (
                                        <div className="text-8xl">🌸</div>
                                    )}
                                </div>
                                <div className="p-6">
                                    <p className="text-amber-600 text-sm font-medium mb-2">{perfume.brand_name}</p>
                                    <h3 className="playfair text-xl font-bold text-gray-900 mb-2 line-clamp-1">{perfume.name}</h3>
                                    <p className="text-gray-600 text-sm mb-4">{perfume.size_ml}ml • {perfume.concentration}</p>
                                    <div className="flex justify-between items-center">
                                        <span className="text-2xl font-bold gradient-text">${perfume.price}</span>
                                        <Link 
                                            to={`/perfume/${perfume.id}`}
                                            className="glass-morphism px-5 py-2.5 rounded-full text-sm text-gray-800 hover-glow transition"
                                        >
                                            Buy Now
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
