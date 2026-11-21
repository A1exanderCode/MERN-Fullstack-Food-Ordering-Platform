const Footer = () => {
    return (
        <div className="bg-orange-500 py-10">
            <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
                <span className="text-3xl font-bold text-white tracking-tight">
                    MernEats.com
                </span>
                <div className="grid grid-cols-1 gap-4">
                    <span className="text-white text-lg tracking-tight flex gap-4">
                        <span>Email: alexanderforprofession@gmail.com</span>
                    </span>
                    <span className="text-white text-lg tracking-tight flex gap-4">
                        <a 
                            href="https://github.com/A1exanderCode/MERN-Fullstack-Food-Ordering-Platform" 
                            target="_blank" 
                            rel="noopener noreferrer"
                        >
                            GitHub Repo: https://github.com/A1exanderCode/MERN-Fullstack-Food-Ordering-Platform
                        </a>
                    </span>
                </div>
            </div>
        </div>
    );
}

export default Footer;