// Button.tsx
import React from 'react';

interface ButtonProps {
    children?: React.ReactNode;
    onClick?: () => void;
    variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'success' | 'transparent';
    size?: 'sm' | 'md' | 'lg' | 'xl';
    text?: string;
    icon?: React.ReactNode;
    disabled?: boolean;
    fullWidth?: boolean;
}

export default function Button({ 
    children, 
    onClick, 
    variant = "primary", 
    size = "md",
    text,
    icon,
    disabled = false,
    fullWidth = false 
}: ButtonProps) {
    const baseStyles = "font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 flex items-center justify-center gap-2";
    
    const variants: Record<string, string> = {
        primary: "bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500",
        secondary: "bg-gray-200 hover:bg-gray-300 text-gray-800 focus:ring-gray-400",
        outline: "border-2 border-blue-600 text-blue-600 hover:bg-blue-50 focus:ring-blue-500",
        danger: "bg-red-600 hover:bg-red-700 text-white focus:ring-red-500",
        success: "bg-green-600 hover:bg-green-700 text-white focus:ring-green-500",
        transparent: "bg-transparent border-2 border-white text-white hover:bg-white hover:text-black focus:ring-white",
    };
    
    const sizes: Record<string, string> = {
        sm: "px-3 py-1.5 text-sm",
        md: "px-5 py-2.5 text-base",
        lg: "px-6 py-3 text-lg",
        xl: "px-8 py-4 text-xl",
    };
    
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? "w-full" : ""} ${disabled ? "opacity-50 cursor-not-allowed" : "transform hover:scale-105 active:scale-95"}`}
        >
            {icon && icon}
            {text || children || "Menu"}
        </button>
    );
}