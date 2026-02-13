const TrackOrderPage = () => {
    const [trackingCode, setTrackingCode] = React.useState('');
    const [order, setOrder] = React.useState(null);
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState('');
    
    const handleTrack = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        
        try {
            const response = await api.get(`orders/track/?code=${trackingCode}`);
            setOrder(response.data);
        } catch (error) {
            setError('Order not found. Please check your tracking code and try again.');
            setOrder(null);
        } finally {
            setLoading(false);
        }
    };
    
    const getStatusColor = (status) => {
        const colors = {
            'PROCESSING': 'from-yellow-500 to-orange-500',
            'PACKED': 'from-blue-500 to-indigo-500',
            'SHIPPED': 'from-amber-500 to-yellow-600',
            'DELIVERED': 'from-green-500 to-emerald-500',
            'CANCELLED': 'from-red-500 to-rose-500',
        };
        return colors[status] || 'from-gray-500 to-gray-600';
    };
    
    const getStatusIcon = (status) => {
        const icons = {
            'PROCESSING': '📦',
            'PACKED': '📋',
            'SHIPPED': '🚚',
            'DELIVERED': '✅',
            'CANCELLED': '❌',
        };
        return icons[status] || '📦';
    };
    
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };
    
    return (
        <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white pt-24 sm:pt-32 pb-20 px-4">
            <FloatingParticles />
            
            <div className="max-w-4xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-8 sm:mb-12">
                    <h1 className="playfair text-3xl sm:text-4xl md:text-5xl font-bold gradient-text mb-3">
                        Track Your Order
                    </h1>
                    <p className="text-gray-600 text-sm sm:text-base">
                        Enter your tracking code to see your order status
                    </p>
                </div>
                
                {/* Search Form */}
                <form onSubmit={handleTrack} className="glass-morphism rounded-2xl p-4 sm:p-6 mb-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
                    <input
                        type="text"
                        placeholder="Enter tracking code (e.g., PRF-ABC123)"
                        className="flex-1 glass-morphism px-4 sm:px-6 py-3 sm:py-4 rounded-xl text-gray-900 placeholder-gray-500 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-amber-500"
                        value={trackingCode}
                        onChange={e => setTrackingCode(e.target.value.toUpperCase())}
                    />
                    <button
                        type="submit"
                        disabled={loading || !trackingCode}
                        className="glass-morphism neon-border px-6 sm:px-8 py-3 sm:py-4 rounded-xl text-gray-900 font-semibold hover-glow transition disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                    >
                        {loading ? (
                            <span className="flex items-center gap-2 justify-center">
                                <div className="w-4 h-4 border-2 border-gray-900 border-t-transparent rounded-full animate-spin"></div>
                                Searching...
                            </span>
                        ) : 'Track Order'}
                    </button>
                </form>
                
                {/* Error Message */}
                {error && (
                    <div className="glass-morphism border-2 border-red-500/50 rounded-2xl p-6 text-center mb-8 animate-shake">
                        <div className="text-4xl mb-3">😕</div>
                        <p className="text-red-600 font-semibold">{error}</p>
                    </div>
                )}
                
                {/* Order Details */}
                {order && (
                    <div className="space-y-6 animate-fadeIn">
                        {/* Status Banner */}
                        <div className={`glass-morphism neon-border rounded-3xl overflow-hidden`}>
                            <div className={`bg-gradient-to-r ${getStatusColor(order.order_status)} p-6 sm:p-8 text-center`}>
                                <div className="text-5xl sm:text-6xl mb-3">{getStatusIcon(order.order_status)}</div>
                                <h2 className="playfair text-2xl sm:text-3xl font-bold text-white mb-2">
                                    {order.order_status.replace('_', ' ')}
                                </h2>
                                <p className="text-white/90 text-sm sm:text-base">
                                    Last updated: {formatDate(order.updated_at)}
                                </p>
                            </div>
                            
                            {/* Order Information */}
                            <div className="p-6 sm:p-8 space-y-6">
                                {/* Tracking & Customer Info */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                                    <div className="glass-morphism rounded-xl p-4">
                                        <p className="text-gray-600 text-xs sm:text-sm mb-1">Tracking Code</p>
                                        <p className="text-gray-900 font-mono font-bold text-base sm:text-lg break-all">
                                            {order.tracking_code}
                                        </p>
                                    </div>
                                    <div className="glass-morphism rounded-xl p-4">
                                        <p className="text-gray-600 text-xs sm:text-sm mb-1">Customer Name</p>
                                        <p className="text-gray-900 font-semibold text-base sm:text-lg">
                                            {order.full_name}
                                        </p>
                                    </div>
                                </div>
                                
                                {/* Product Details */}
                                <div className="glass-morphism rounded-xl p-4 sm:p-6">
                                    <h3 className="text-gray-900 font-bold text-lg sm:text-xl mb-4 flex items-center gap-2">
                                        <span>🌸</span> Product Details
                                    </h3>
                                    <div className="space-y-3">
                                        <div className="flex justify-between items-start gap-4">
                                            <span className="text-gray-600 text-sm sm:text-base">Perfume</span>
                                            <span className="text-gray-900 font-semibold text-sm sm:text-base text-right">
                                                {order.perfume_name}
                                            </span>
                                        </div>
                                        <div className="flex justify-between items-center gap-4">
                                            <span className="text-gray-600 text-sm sm:text-base">Quantity</span>
                                            <span className="text-gray-900 font-semibold text-sm sm:text-base">
                                                {order.quantity} {order.quantity > 1 ? 'items' : 'item'}
                                            </span>
                                        </div>
                                        <div className="border-t border-gray-200 pt-3 mt-3">
                                            <div className="flex justify-between items-center gap-4">
                                                <span className="text-gray-900 font-semibold text-base sm:text-lg">Total Amount</span>
                                                <span className="text-2xl sm:text-3xl font-bold gradient-text">
                                                    ${parseFloat(order.total_amount).toFixed(2)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Order Timeline */}
                                <div className="glass-morphism rounded-xl p-4 sm:p-6">
                                    <h3 className="text-gray-900 font-bold text-lg sm:text-xl mb-4 flex items-center gap-2">
                                        <span>📅</span> Order Timeline
                                    </h3>
                                    <div className="space-y-3">
                                        <div className="flex justify-between items-start gap-4 flex-wrap">
                                            <span className="text-gray-600 text-sm sm:text-base">Order Placed</span>
                                            <span className="text-gray-900 font-medium text-sm sm:text-base text-right">
                                                {formatDate(order.created_at)}
                                            </span>
                                        </div>
                                        <div className="flex justify-between items-start gap-4 flex-wrap">
                                            <span className="text-gray-600 text-sm sm:text-base">Last Updated</span>
                                            <span className="text-gray-900 font-medium text-sm sm:text-base text-right">
                                                {formatDate(order.updated_at)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Shipping Address */}
                                <div className="glass-morphism rounded-xl p-4 sm:p-6">
                                    <h3 className="text-gray-900 font-bold text-lg sm:text-xl mb-4 flex items-center gap-2">
                                        <span>📍</span> Shipping Address
                                    </h3>
                                    <p className="text-gray-900 leading-relaxed text-sm sm:text-base">
                                        {order.full_name}<br />
                                        {order.address_line1}
                                        {order.address_line2 && <>, {order.address_line2}</>}<br />
                                        {order.city}, {order.state} {order.postal_code}<br />
                                        {order.country}
                                    </p>
                                </div>
                                
                                {/* Help Section */}
                                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 sm:p-6 mt-6">
                                    <h4 className="text-gray-900 font-bold text-base sm:text-lg mb-2 flex items-center gap-2">
                                        <span>💡</span> Need Help?
                                    </h4>
                                    <p className="text-gray-700 text-sm sm:text-base mb-3">
                                        If you have any questions about your order, please contact our support team.
                                    </p>
                                    <button className="glass-morphism px-4 sm:px-6 py-2 sm:py-3 rounded-full text-gray-800 font-semibold hover-glow transition text-sm sm:text-base">
                                        Contact Support
                                    </button>
                                </div>
                            </div>
                        </div>
                        
                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                            <button 
                                onClick={() => window.print()}
                                className="glass-morphism px-6 sm:px-8 py-3 sm:py-4 rounded-full text-gray-800 font-semibold hover-glow transition flex items-center justify-center gap-2"
                            >
                                <span>🖨️</span> Print Details
                            </button>
                            <Link 
                                to="/shop"
                                className="glass-morphism neon-border px-6 sm:px-8 py-3 sm:py-4 rounded-full text-gray-800 font-semibold hover-glow transition text-center"
                            >
                                Continue Shopping
                            </Link>
                        </div>
                    </div>
                )}
                
                {/* Empty State */}
                {!order && !error && !loading && (
                    <div className="text-center py-12 sm:py-16">
                        <div className="text-6xl sm:text-8xl mb-6">📦</div>
                        <p className="text-gray-600 text-base sm:text-lg mb-2">
                            Enter your tracking code above to view your order status
                        </p>
                        <p className="text-gray-500 text-sm sm:text-base">
                            You can find your tracking code in the order confirmation email
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};