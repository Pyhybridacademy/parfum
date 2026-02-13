// Router utilities
const useHashRouter = () => {
    const [currentPath, setCurrentPath] = React.useState(window.location.hash.slice(1) || '/');
    
    React.useEffect(() => {
        const handleHashChange = () => {
            setCurrentPath(window.location.hash.slice(1) || '/');
        };
        window.addEventListener('hashchange', handleHashChange);
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);
    
    return currentPath;
};

const navigate = (path) => {
    window.location.hash = path;
};

const Link = ({ to, children, className, onClick }) => {
    return React.createElement('a', {
        href: `#${to}`,
        className: className,
        onClick: (e) => {
            e.preventDefault();
            if (onClick) onClick(e);
            navigate(to);
        }
    }, children);
};

const useParams = () => {
    const path = useHashRouter();
    const match = path.match(/\/perfume\/(\d+)|\/order-success\/([^/]+)|\/track\/([^/]+)/);
    if (match) {
        return {
            id: match[1],
            trackingCode: match[2] || match[3]
        };
    }
    return {};
};

// API Configuration
function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

const api = axios.create({
    baseURL: '/api/',
    headers: {
        'X-CSRFToken': getCookie('csrftoken')
    }
});
