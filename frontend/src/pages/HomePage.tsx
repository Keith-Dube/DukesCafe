// HomePage.tsx - Modified version
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import backgroundImage from "../images/pexels-80157002-9060983.jpg";

export default function HomePage() {
  const navigate = useNavigate();

  const handleButtonClick = (): void => {
    navigate("/menu");
  };

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-no-repeat relative"
      style={{ 
        backgroundImage: `url(${backgroundImage})` 
      }}
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40"></div>
      
      {/* Content */}
      <div className="relative min-h-screen flex flex-col items-center justify-center px-4">
        <div className="text-center animate-fade-in">
          <div className="text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-wide drop-shadow-lg animate-slide-down">
            WELCOME.
          </div>
          <span className="block text-xl md:text-2xl lg:text-3xl text-white/90 mb-12 drop-shadow-md animate-slide-up">
            check out our Menu
          </span>
          {/* Added flex justify-center here */}
          <div className="flex justify-center animate-fade-in-up">
            <Button onClick={handleButtonClick} text="View Menu" variant="transparent" size="lg" />
          </div>
        </div>
      </div>
    </div>
  );
}