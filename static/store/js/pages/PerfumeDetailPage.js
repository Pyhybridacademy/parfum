const PerfumeDetailPage = () => {
    const { id } = useParams();
    const [perfume, setPerfume] = React.useState(null);
    const [paymentAccounts, setPaymentAccounts] = React.useState([]);
    const [quantity, setQuantity] = React.useState(1);
    const [loading, setLoading] = React.useState(true);
    const [submitting, setSubmitting] = React.useState(false);
    const [formData, setFormData] = React.useState({
        full_name: '', email: '', phone: '', address_line1: '', address_line2: '',
        city: '', state: '', country: '', postal_code: '', payment_account: '',
        payment_note: '', payment_receipt: null
    });
    
    React.useEffect(() => {
        Promise.all([
            api.get(`perfumes/${id}/`),
            api.get('payment-accounts/')
        ]).then(([perfumeRes, paymentRes]) => {
            setPerfume(perfumeRes.data);
            const accounts = paymentRes.data || [];
            setPaymentAccounts(accounts);
            if (accounts.length > 0) {
                setFormData(prev => ({ ...prev, payment_account: accounts[0].id }));
            }
        }).finally(() => setLoading(false));
    }, [id]);
    
    const handleFileChange = (e) => {
        setFormData({ ...formData, payment_receipt: e.target.files[0] });
    };
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.payment_receipt) {
            alert('Please upload payment receipt');
            return;
        }
        
        setSubmitting(true);
        
        const orderData = new FormData();
        Object.keys(formData).forEach(key => {
            if (formData[key] && key !== 'payment_receipt') {
                orderData.append(key, formData[key]);
            }
        });
        orderData.append('payment_receipt', formData.payment_receipt);
        orderData.append('perfume', id);
        orderData.append('quantity', quantity);
        
        try {
            const response = await axios.post('/api/orders/', orderData, {
                headers: { 'X-CSRFToken': getCookie('csrftoken') }
            });
            navigate(`/order-success/${response.data.tracking_code}`);
        } catch (error) {
            alert(`Error: ${JSON.stringify(error.response?.data || error.message)}`);
        } finally {
            setSubmitting(false);
        }
    };
    
    if (loading) return (
        <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white flex items-center justify-center">
            <div className="loading-spinner"></div>
        </div>
    );
    
    if (!perfume) return (
        <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white flex items-center justify-center px-4 text-center">
            <div>
                <div className="text-6xl mb-4">😕</div>
                <h2 className="playfair text-3xl font-bold text-gray-900 mb-4">Perfume Not Found</h2>
                <Link to="/shop" className="glass-morphism neon-border px-6 py-3 rounded-full text-gray-800 hover-glow transition inline-block">
                    Browse Collection
                </Link>
            </div>
        </div>
    );
    
    return (
        <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white pt-32 pb-20 px-4 sm:px-6 lg:px-8">
            <FloatingParticles />
            
            <div className="max-w-6xl mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="glass-morphism rounded-3xl p-12 flex items-center justify-center neon-border sticky top-32 h-fit">
                        {perfume.image ? (
                            <img 
                                src={perfume.image} 
                                alt={perfume.name}
                                className="max-w-full max-h-96 object-contain filter drop-shadow-2xl"
                            />
                        ) : (
                            <div className="text-9xl">🌸</div>
                        )}
                    </div>
                    
                    <div className="glass-morphism rounded-3xl p-8">
                        <p className="text-amber-600 font-medium mb-2">{perfume.brand_name}</p>
                        <h1 className="playfair text-4xl font-bold text-gray-900 mb-4">{perfume.name}</h1>
                        <p className="text-gray-700 mb-6">{perfume.description}</p>
                        
                        <div className="grid grid-cols-2 gap-4 mb-6">
                            <div className="glass-morphism p-4 rounded-xl">
                                <p className="text-gray-600 text-sm">Size</p>
                                <p className="text-gray-900 font-semibold">{perfume.size_ml}ml</p>
                            </div>
                            <div className="glass-morphism p-4 rounded-xl">
                                <p className="text-gray-600 text-sm">Type</p>
                                <p className="text-gray-900 font-semibold">{perfume.concentration}</p>
                            </div>
                        </div>
                        
                        <div className="text-3xl font-bold gradient-text mb-8">${perfume.price}</div>
                        
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <input type="text" placeholder="Full Name *" required
                                    className="glass-morphism px-4 py-3 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                                    value={formData.full_name} onChange={e => setFormData({...formData, full_name: e.target.value})} />
                                <input type="email" placeholder="Email *" required
                                    className="glass-morphism px-4 py-3 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                                    value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                            </div>
                            
                            <input type="tel" placeholder="Phone *" required
                                className="w-full glass-morphism px-4 py-3 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                                value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                            
                            <input type="text" placeholder="Address *" required
                                className="w-full glass-morphism px-4 py-3 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                                value={formData.address_line1} onChange={e => setFormData({...formData, address_line1: e.target.value})} />
                            
                            <div className="grid grid-cols-2 gap-4">
                                <input type="text" placeholder="City *" required
                                    className="glass-morphism px-4 py-3 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                                    value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} />
                                <input type="text" placeholder="State *" required
                                    className="glass-morphism px-4 py-3 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                                    value={formData.state} onChange={e => setFormData({...formData, state: e.target.value})} />
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                                <input type="text" placeholder="Country *" required
                                    className="glass-morphism px-4 py-3 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                                    value={formData.country} onChange={e => setFormData({...formData, country: e.target.value})} />
                                <input type="text" placeholder="Postal Code *" required
                                    className="glass-morphism px-4 py-3 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                                    value={formData.postal_code} onChange={e => setFormData({...formData, postal_code: e.target.value})} />
                            </div>
                            
                            <input type="number" min="1" placeholder="Quantity"
                                className="w-32 glass-morphism px-4 py-3 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                                value={quantity} onChange={e => setQuantity(parseInt(e.target.value) || 1)} />
                            
                            <div className="glass-morphism neon-border rounded-2xl p-6 mt-6">
                                <h3 className="playfair text-xl font-bold text-gray-900 mb-4">💳 Payment Details</h3>
                                
                                {paymentAccounts.length > 0 ? (
                                    <>
                                        <div className="bg-amber-100/40 p-4 rounded-xl mb-4">
                                            <p className="text-gray-900 font-medium">{paymentAccounts[0]?.bank_name}</p>
                                            <p className="text-gray-700 text-sm">{paymentAccounts[0]?.account_name}</p>
                                            <p className="text-amber-700 font-mono text-sm">{paymentAccounts[0]?.account_number}</p>
                                        </div>
                                        
                                        <select className="w-full glass-morphism px-4 py-3 rounded-xl text-gray-900 mb-4 focus:outline-none focus:ring-2 focus:ring-amber-500"
                                            value={formData.payment_account} onChange={e => setFormData({...formData, payment_account: e.target.value})} required>
                                            {paymentAccounts.map(account => (
                                                <option key={account.id} value={account.id}>{account.bank_name} - {account.account_name}</option>
                                            ))}
                                        </select>
                                        
                                        <input type="file" accept="image/*" onChange={handleFileChange}
                                            className="w-full text-sm text-gray-700 file:mr-4 file:py-3 file:px-6 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-amber-600 file:text-white hover:file:bg-amber-700 file:cursor-pointer" required />
                                        <p className="text-xs text-gray-600 mt-2">Upload payment receipt</p>
                                    </>
                                ) : (
                                    <p className="text-yellow-600">No payment accounts available</p>
                                )}
                            </div>
                            
                            <div className="flex justify-between items-center pt-6">
                                <div>
                                    <p className="text-gray-600 text-sm">Total</p>
                                    <p className="text-3xl font-bold gradient-text">${perfume.price * quantity}</p>
                                </div>
                                <button type="submit" disabled={submitting || paymentAccounts.length === 0}
                                    className="glass-morphism neon-border px-8 py-4 rounded-full text-gray-900 font-semibold hover-glow transition disabled:opacity-50">
                                    {submitting ? 'Processing...' : 'Place Order'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};
