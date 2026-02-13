const FloatingHelpWidget = () => {
    const [isOpen, setIsOpen] = React.useState(false);
    
    const contactInfo = {
        email: 'support@elyseeparfums.com',
        phone: '+1 (555) 123-4567',
        whatsapp: '+1 (555) 123-4567',
        address: '123 Luxury Ave, Paris, France'
    };
    
    const socialLinks = [
        { name: 'Facebook', icon: '📘', url: 'https://facebook.com/elyseeparfums', color: 'hover:text-blue-600' },
        { name: 'Instagram', icon: '📸', url: 'https://instagram.com/elyseeparfums', color: 'hover:text-pink-600' },
        { name: 'TikTok', icon: '🎵', url: 'https://tiktok.com/@elyseeparfums', color: 'hover:text-gray-900' },
        { name: 'X (Twitter)', icon: '🐦', url: 'https://x.com/elyseeparfums', color: 'hover:text-blue-500' },
    ];
    
    const staticPages = [
        { name: 'Terms & Conditions', url: '/terms', icon: '📋' },
        { name: 'Privacy Policy', url: '/privacy', icon: '🔒' },
        { name: 'Refund Policy', url: '/refund-policy', icon: '💰' },
        { name: 'Shipping Info', url: '/shipping', icon: '📦' },
    ];
    
    return (
        <>
            {/* Floating Button */}
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 z-50 w-14 h-14 sm:w-16 sm:h-16 rounded-full glass-morphism neon-border flex items-center justify-center text-2xl sm:text-3xl shadow-lg hover-glow transition-all duration-300 group"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Help & Contact"
            >
                <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                >
                    {isOpen ? '✕' : '💬'}
                </motion.span>
                
                {/* Notification Badge (optional) */}
                {!isOpen && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-amber-500 to-rose-500 rounded-full animate-pulse"></span>
                )}
            </motion.button>
            
            {/* Help Card */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                        className="fixed bottom-24 right-6 z-40 w-[90vw] max-w-sm max-h-[80vh] overflow-y-auto"
                    >
                        <div className="glass-morphism neon-border rounded-3xl shadow-2xl overflow-hidden">
                            {/* Header */}
                            <div className="bg-gradient-to-r from-amber-500 to-rose-500 p-6 text-white">
                                <h3 className="playfair text-2xl font-bold mb-1">Need Help?</h3>
                                <p className="text-white/90 text-sm">We're here to assist you</p>
                            </div>
                            
                            <div className="p-6 space-y-6">
                                {/* Contact Methods */}
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                                        <span>📞</span> Contact Us
                                    </h4>
                                    <div className="space-y-2">
                                        <a 
                                            href={`mailto:${contactInfo.email}`}
                                            className="flex items-center gap-3 p-3 glass-morphism rounded-xl hover-glow transition group"
                                        >
                                            <span className="text-xl">📧</span>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-xs text-gray-600">Email</p>
                                                <p className="text-sm text-gray-900 font-medium truncate group-hover:text-amber-600 transition">
                                                    {contactInfo.email}
                                                </p>
                                            </div>
                                        </a>
                                        
                                        <a 
                                            href={`tel:${contactInfo.phone}`}
                                            className="flex items-center gap-3 p-3 glass-morphism rounded-xl hover-glow transition group"
                                        >
                                            <span className="text-xl">📱</span>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-xs text-gray-600">Phone</p>
                                                <p className="text-sm text-gray-900 font-medium group-hover:text-amber-600 transition">
                                                    {contactInfo.phone}
                                                </p>
                                            </div>
                                        </a>
                                        
                                        <a 
                                            href={`https://wa.me/${contactInfo.whatsapp.replace(/[^0-9]/g, '')}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-3 p-3 glass-morphism rounded-xl hover-glow transition group"
                                        >
                                            <span className="text-xl">💚</span>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-xs text-gray-600">WhatsApp</p>
                                                <p className="text-sm text-gray-900 font-medium group-hover:text-green-600 transition">
                                                    Chat with us
                                                </p>
                                            </div>
                                        </a>
                                    </div>
                                </div>
                                
                                {/* Social Media */}
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                                        <span>🌟</span> Follow Us
                                    </h4>
                                    <div className="grid grid-cols-2 gap-2">
                                        {socialLinks.map((social) => (
                                            <a
                                                key={social.name}
                                                href={social.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`flex items-center gap-2 p-3 glass-morphism rounded-xl hover-glow transition ${social.color} group`}
                                            >
                                                <span className="text-xl">{social.icon}</span>
                                                <span className="text-sm font-medium text-gray-900 group-hover:font-bold transition">
                                                    {social.name.split(' ')[0]}
                                                </span>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                                
                                {/* Static Pages */}
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                                        <span>📄</span> Information
                                    </h4>
                                    <div className="space-y-2">
                                        {staticPages.map((page) => (
                                            <a
                                                key={page.name}
                                                href={page.url}
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    setIsOpen(false);
                                                    // You can navigate to the page here if you have routing
                                                    // Or create modal content for each page
                                                    alert(`Navigate to ${page.name} - Coming soon!`);
                                                }}
                                                className="flex items-center gap-3 p-3 glass-morphism rounded-xl hover-glow transition group"
                                            >
                                                <span className="text-lg">{page.icon}</span>
                                                <span className="text-sm text-gray-900 font-medium group-hover:text-amber-600 transition">
                                                    {page.name}
                                                </span>
                                                <svg className="w-4 h-4 ml-auto text-gray-400 group-hover:text-amber-600 group-hover:translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                </svg>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                                
                                {/* Quick Links */}
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                                        <span>⚡</span> Quick Links
                                    </h4>
                                    <div className="flex gap-2 flex-wrap">
                                        <Link
                                            to="/track"
                                            onClick={() => setIsOpen(false)}
                                            className="px-4 py-2 glass-morphism rounded-full text-sm font-medium text-gray-800 hover-glow transition"
                                        >
                                            Track Order
                                        </Link>
                                        <Link
                                            to="/shop"
                                            onClick={() => setIsOpen(false)}
                                            className="px-4 py-2 glass-morphism rounded-full text-sm font-medium text-gray-800 hover-glow transition"
                                        >
                                            Shop Now
                                        </Link>
                                    </div>
                                </div>
                                
                                {/* Business Hours (optional) */}
                                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                                    <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2 text-sm">
                                        <span>🕐</span> Business Hours
                                    </h4>
                                    <div className="text-xs text-gray-700 space-y-1">
                                        <p>Mon - Fri: 9:00 AM - 6:00 PM</p>
                                        <p>Saturday: 10:00 AM - 4:00 PM</p>
                                        <p>Sunday: Closed</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
            
            {/* Backdrop */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30"
                    />
                )}
            </AnimatePresence>
        </>
    );
};