const { motion, AnimatePresence } = window.Motion;

const ANIMATIONS = {
    container: {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.1 },
        },
        exit: {
            opacity: 0,
            transition: { duration: 0.2 },
        },
    },
    item: {
        hidden: { opacity: 0, y: 20, filter: 'blur(10px)' },
        visible: {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            transition: { type: 'spring', stiffness: 100, damping: 20 },
        },
        exit: { opacity: 0, y: -10, filter: 'blur(5px)' },
    },
};

const getImageVariants = (index, totalItems) => {
    const isLeft = index % 2 === 0;
    return {
        initial: {
            opacity: 0,
            scale: 1.5,
            filter: 'blur(15px)',
            rotate: isLeft ? -30 : 30,
            x: isLeft ? -80 : 80,
        },
        animate: {
            opacity: 1,
            scale: 1,
            filter: 'blur(0px)',
            rotate: 0,
            x: 0,
            transition: { type: 'spring', stiffness: 260, damping: 20 },
        },
        exit: {
            opacity: 0,
            scale: 0.6,
            filter: 'blur(20px)',
            transition: { duration: 0.25 },
        },
    };
};

const BackgroundGradient = ({ isLeft }) => (
    <div className="fixed inset-0 pointer-events-none">
        <motion.div
            animate={{
                background: isLeft
                    ? 'radial-gradient(circle at 0% 50%, rgba(218, 165, 32, 0.12), transparent 50%)'
                    : 'radial-gradient(circle at 100% 50%, rgba(244, 164, 96, 0.12), transparent 50%)',
            }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
        />
    </div>
);

const ProductVisual = ({ perfume, isLeft, index, totalItems }) => {
    const gradientColor = isLeft ? 'from-amber-400 to-yellow-600' : 'from-orange-300 to-rose-400';
    const glowColor = isLeft ? 'bg-amber-500' : 'bg-rose-400';
    const ringColor = isLeft ? 'border-l-amber-400/50' : 'border-r-rose-400/50';
    
    return (
        <motion.div layout="position" className="relative group shrink-0">
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className={`absolute inset-[-20%] rounded-full border border-dashed border-white/10 ${ringColor}`}
            />
            <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className={`absolute inset-0 rounded-full bg-gradient-to-br ${gradientColor} blur-2xl opacity-40`}
            />

            <div className="relative h-80 w-80 md:h-[450px] md:w-[450px] rounded-full border border-amber-200/30 shadow-2xl flex items-center justify-center overflow-hidden bg-white/40 backdrop-blur-sm">
                <motion.div
                    animate={{ y: [-10, 10, -10] }}
                    transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
                    className="relative z-10 w-full h-full flex items-center justify-center"
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={perfume.id}
                            variants={getImageVariants(index, totalItems)}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            className="w-full h-full flex items-center justify-center"
                        >
                            {perfume.image ? (
                                <img
                                    src={perfume.image}
                                    alt={perfume.name}
                                    className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-4"
                                    draggable={false}
                                />
                            ) : (
                                <div className="text-9xl">🌸</div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </motion.div>
            </div>

            <motion.div
                layout="position"
                className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap"
            >
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-gray-700 bg-white/90 px-4 py-2 rounded-full border border-amber-200/50 backdrop-blur">
                    <span className={`h-1.5 w-1.5 rounded-full ${glowColor} animate-pulse`} />
                    In Stock
                </div>
            </motion.div>
        </motion.div>
    );
};

const ProductDetails = ({ perfume, isLeft }) => {
    const alignClass = isLeft ? 'items-start text-left' : 'items-end text-right';
    const flexDirClass = isLeft ? 'flex-row' : 'flex-row-reverse';
    const barColorClass = isLeft ? 'left-0 bg-amber-500' : 'right-0 bg-rose-400';

    const features = [
        { label: 'Size', value: Math.min((perfume.size_ml / 100) * 100, 100) },
        { label: 'Luxury Rating', value: 95 },
    ];

    return (
        <motion.div
            variants={ANIMATIONS.container}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={`flex flex-col ${alignClass}`}
        >
            <motion.h2 variants={ANIMATIONS.item} className="text-sm font-bold uppercase tracking-[0.2em] text-gray-600 mb-2">
                {perfume.brand_name}
            </motion.h2>
            <motion.h1 variants={ANIMATIONS.item} className="text-4xl md:text-5xl font-bold tracking-tight mb-2 text-transparent bg-clip-text bg-gradient-to-b from-gray-800 to-gray-600 playfair">
                {perfume.name}
            </motion.h1>
            <motion.p variants={ANIMATIONS.item} className={`text-gray-600 mb-8 max-w-sm leading-relaxed ${isLeft ? 'mr-auto' : 'ml-auto'}`}>
                {perfume.description || 'A luxurious fragrance that embodies elegance and sophistication.'}
            </motion.p>

            <motion.div variants={ANIMATIONS.item} className="w-full space-y-6 bg-white/50 p-6 rounded-2xl border border-amber-200/30 backdrop-blur-sm">
                {features.map((feature, idx) => (
                    <div key={feature.label} className="group">
                        <div className={`flex items-center justify-between mb-3 text-sm ${flexDirClass}`}>
                            <span className={`${feature.value > 50 ? 'text-gray-800' : 'text-gray-600'}`}>
                                {feature.label}
                            </span>
                            <span className="font-mono text-xs text-gray-500">
                                {feature.label === 'Size' ? `${perfume.size_ml}ml` : `${feature.value}%`}
                            </span>
                        </div>
                        <div className="relative h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${feature.value}%` }}
                                transition={{ duration: 1, delay: 0.4 + idx * 0.15 }}
                                className={`absolute top-0 bottom-0 ${barColorClass} opacity-80`}
                            />
                        </div>
                    </div>
                ))}

                <div className="pt-4 border-t border-gray-300/50">
                    <div className={`flex items-center justify-between ${flexDirClass}`}>
                        <span className="text-gray-600 text-sm">{perfume.concentration}</span>
                        <span className="text-2xl font-bold gradient-text">${perfume.price}</span>
                    </div>
                </div>

                <div className={`flex ${isLeft ? 'justify-start' : 'justify-end'}`}>
                    <Link
                        to={`/perfume/${perfume.id}`}
                        className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-700 hover:text-gray-900 transition-colors group"
                    >
                        Shop Now
                        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>
                </div>
            </motion.div>
        </motion.div>
    );
};

const Switcher = ({ activePerfume, perfumes, onToggle }) => {
    return (
        <div className="fixed bottom-12 inset-x-0 flex justify-center z-50 pointer-events-none">
            <motion.div layout className="pointer-events-auto flex items-center gap-2 p-1.5 rounded-full bg-white/90 backdrop-blur-2xl border border-amber-200/50 shadow-[0_20px_60px_rgba(0,0,0,0.15)] ring-1 ring-amber-100/50 overflow-x-auto max-w-[90vw]">
                {perfumes.map((perfume) => (
                    <motion.button
                        key={perfume.id}
                        onClick={() => onToggle(perfume)}
                        whileTap={{ scale: 0.96 }}
                        className="relative px-6 h-12 rounded-full flex items-center justify-center text-sm font-medium focus:outline-none whitespace-nowrap"
                    >
                        {activePerfume.id === perfume.id && (
                            <motion.div
                                layoutId="island-surface"
                                className="absolute inset-0 rounded-full bg-gradient-to-b from-amber-100/80 to-amber-50/60 shadow-inner"
                                transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                            />
                        )}
                        <span className={`relative z-10 transition-colors duration-300 ${activePerfume.id === perfume.id ? 'text-gray-900 font-semibold' : 'text-gray-600 hover:text-gray-800'}`}>
                            {perfume.name.length > 15 ? perfume.name.substring(0, 15) + '...' : perfume.name}
                        </span>
                        {activePerfume.id === perfume.id && (
                            <motion.span
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="absolute -bottom-1 h-1 w-6 rounded-full bg-gradient-to-r from-transparent via-amber-500/80 to-transparent"
                            />
                        )}
                    </motion.button>
                ))}
            </motion.div>
        </div>
    );
};

const SpatialPerfumeShowcase = ({ perfumes }) => {
    const [activeIndex, setActiveIndex] = React.useState(0);
    
    if (!perfumes || perfumes.length === 0) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="loading-spinner"></div>
            </div>
        );
    }
    
    const activePerfume = perfumes[activeIndex];
    const isLeft = activeIndex % 2 === 0;

    return (
        <div className="relative min-h-screen w-full bg-gradient-to-br from-amber-50 via-white to-rose-50 text-gray-900 overflow-hidden selection:bg-amber-200 flex flex-col items-center justify-center">
            <BackgroundGradient isLeft={isLeft} />

            <main className="relative z-10 w-full px-6 py-8 flex flex-col justify-center max-w-7xl mx-auto">
                <motion.div
                    layout
                    transition={{ type: 'spring', bounce: 0, duration: 0.9 }}
                    className={`flex flex-col md:flex-row items-center justify-center gap-12 md:gap-32 lg:gap-48 w-full ${
                        isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                >
                    <ProductVisual 
                        perfume={activePerfume} 
                        isLeft={isLeft} 
                        index={activeIndex}
                        totalItems={perfumes.length}
                    />

                    <motion.div layout="position" className="w-full max-w-md">
                        <AnimatePresence mode="wait">
                            <ProductDetails 
                                key={activePerfume.id}
                                perfume={activePerfume} 
                                isLeft={isLeft} 
                            />
                        </AnimatePresence>
                    </motion.div>
                </motion.div>
            </main>

            <Switcher 
                activePerfume={activePerfume} 
                perfumes={perfumes}
                onToggle={(perfume) => {
                    const index = perfumes.findIndex(p => p.id === perfume.id);
                    setActiveIndex(index);
                }}
            />
            
            <div className="absolute bottom-28 left-1/2 transform -translate-x-1/2 animate-bounce">
                <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
            </div>
        </div>
    );
};
