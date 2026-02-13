const FloatingParticles = () => {
    const particles = Array.from({ length: 30 }, (_, i) => ({
        id: i,
        size: Math.random() * 100 + 50,
        left: Math.random() * 100,
        delay: Math.random() * 10,
        duration: Math.random() * 15 + 20
    }));
    
    return (
        <div className="floating-particles">
            {particles.map(p => (
                <div
                    key={p.id}
                    className="particle"
                    style={{
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                        left: `${p.left}%`,
                        animationDelay: `${p.delay}s`,
                        animationDuration: `${p.duration}s`
                    }}
                />
            ))}
        </div>
    );
};
