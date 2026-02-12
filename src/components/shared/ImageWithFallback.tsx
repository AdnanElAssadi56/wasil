import { useState, useEffect } from "react";
import {
    Store,
    Utensils,
    Coffee,
    ShoppingBasket,
    Pill,
    Croissant,
    ShoppingBag,
    Image as ImageIcon,
    Pizza,
    Apple,
    Carrot,
    Beef,
    Fish
} from "lucide-react";

type ImageType = 'restaurant' | 'food' | 'drink' | 'grocery' | 'pharmacy' | 'bakery' | 'retail' | 'generic' | 'vegetable' | 'meat' | 'seafood';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
    fallbackType?: ImageType;
    iconSize?: number;
}

export function ImageWithFallback({
    src,
    alt,
    className,
    fallbackType = 'generic',
    iconSize = 24,
    ...props
}: ImageWithFallbackProps) {
    const [error, setError] = useState(false);

    useEffect(() => {
        setError(false);
    }, [src]);

    if (error || !src) {
        const style = getStyleForType(fallbackType, iconSize);
        return (
            <div
                className={`flex flex-col items-center justify-center ${style.bg} ${style.text} ${className} transition-colors duration-300`}
                role="img"
                aria-label={`${alt} placeholder`}
            >
                {style.icon}
            </div>
        );
    }

    return (
        <img
            src={src}
            alt={alt}
            className={className}
            onError={() => setError(true)}
            {...props}
        />
    );
}

function getStyleForType(type: ImageType, size: number) {
    // Default size scaling if not provided
    const s = size;

    switch (type) {
        case 'restaurant':
            return { bg: 'bg-orange-50', text: 'text-orange-400', icon: <Store size={s} /> };
        case 'food':
            return { bg: 'bg-red-50', text: 'text-red-400', icon: <Utensils size={s} /> };
        case 'drink':
            return { bg: 'bg-amber-50', text: 'text-amber-600', icon: <Coffee size={s} /> };
        case 'grocery':
            return { bg: 'bg-emerald-50', text: 'text-emerald-500', icon: <ShoppingBasket size={s} /> };
        case 'vegetable':
            return { bg: 'bg-green-50', text: 'text-green-500', icon: <Carrot size={s} /> };
        case 'meat':
            return { bg: 'bg-red-50', text: 'text-red-600', icon: <Beef size={s} /> };
        case 'seafood':
            return { bg: 'bg-blue-50', text: 'text-blue-400', icon: <Fish size={s} /> };
        case 'pharmacy':
            return { bg: 'bg-blue-50', text: 'text-blue-500', icon: <Pill size={s} /> };
        case 'bakery':
            return { bg: 'bg-yellow-50', text: 'text-yellow-600', icon: <Croissant size={s} /> };
        case 'retail':
            return { bg: 'bg-purple-50', text: 'text-purple-500', icon: <ShoppingBag size={s} /> };
        default:
            return { bg: 'bg-gray-100', text: 'text-gray-300', icon: <ImageIcon size={s} /> };
    }
}
