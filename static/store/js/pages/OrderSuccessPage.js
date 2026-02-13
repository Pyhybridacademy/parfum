const OrderSuccessPage = () => {
    const { trackingCode } = useParams();
    
    return (
        <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white flex items-center justify-center px-4">
            <FloatingParticles />
            
            <div className="glass-morphism neon-border rounded-3xl p-12 max-w-2xl text-center relative z-10">
                <div className="text-6xl mb-6">🎉</div>
                <h2 className="playfair text-4xl font-bold gradient-text mb-4">Order Placed!</h2>
                <p className="text-gray-700 mb-8">Your order has been received and is pending verification.</p>
                
                <div className="glass-morphism rounded-2xl p-6 mb-8">
                    <p className="text-amber-600 text-sm mb-2">Tracking Code</p>
                    <p className="playfair text-4xl font-bold gradient-text mb-2">{trackingCode}</p>
                    <p className="text-gray-600 text-sm">Save this code to track your order</p>
                </div>
                
                <Link 
                    to={`/track?code=${trackingCode}`}
                    className="glass-morphism neon-border px-8 py-4 rounded-full text-gray-900 font-semibold hover-glow transition inline-block"
                >
                    Track Your Order
                </Link>
            </div>
        </div>
    );
};
