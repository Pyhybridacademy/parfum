const HomePage = () => {
    const [featuredPerfumes, setFeaturedPerfumes] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    
    React.useEffect(() => {
        api.get('perfumes/featured/')
            .then(res => {
                setFeaturedPerfumes(res.data.slice(0, 8));
            })
            .catch(err => console.error('Error:', err))
            .finally(() => setLoading(false));
    }, []);
    
    return (
        <>
            {/* Hero Section with Spatial Showcase */}
            <section className="min-h-screen pt-20 sm:pt-24">
                <FloatingParticles />
                
                {loading ? (
                    <div className="flex items-center justify-center min-h-screen">
                        <div className="loading-spinner"></div>
                    </div>
                ) : (
                    <SpatialPerfumeShowcase perfumes={featuredPerfumes} />
                )}
            </section>
            
            {/* Featured Section */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-amber-50">
                <div className="max-w-7xl mx-auto">
                    <h2 className="playfair text-4xl sm:text-5xl font-bold text-center gradient-text mb-4">
                        Featured Collection
                    </h2>
                    <p className="text-center text-gray-600 text-lg mb-16">
                        Handpicked fragrances that define elegance
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {featuredPerfumes.slice(0, 4).map((perfume, index) => (
                            <div 
                                key={perfume.id} 
                                className="product-grid-item glass-morphism rounded-3xl overflow-hidden hover-glow"
                                style={{animationDelay: `${index * 0.1}s`}}
                            >
                                <div className="h-64 flex items-center justify-center p-8 bg-gradient-to-br from-amber-100/30 to-rose-100/30">
                                    {perfume.image ? (
                                        <img 
                                            src={perfume.image} 
                                            alt={perfume.name}
                                            className="max-h-full max-w-full object-contain filter drop-shadow-2xl"
                                        />
                                    ) : (
                                        <div className="text-7xl">🌸</div>
                                    )}
                                </div>
                                <div className="p-6">
                                    <p className="text-amber-600 text-sm font-medium mb-2">{perfume.brand_name}</p>
                                    <h3 className="playfair text-xl font-bold text-gray-900 mb-2">{perfume.name}</h3>
                                    <p className="text-gray-600 text-sm mb-4">{perfume.size_ml}ml • {perfume.concentration}</p>
                                    <div className="flex justify-between items-center">
                                        <span className="text-2xl font-bold gradient-text">${perfume.price}</span>
                                        <Link 
                                            to={`/perfume/${perfume.id}`}
                                            className="glass-morphism px-5 py-2.5 rounded-full text-sm text-gray-800 hover-glow transition"
                                        >
                                            View Details
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};