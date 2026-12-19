import { createContext, useMemo, useState } from 'react'
import { products } from '../assets/assets'
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

export const ShopContext = createContext()

const ShopContextProvider = ({ children }) => {

    const currency = 'Rs.';
    const deliveryCharge = 200;
    const [search,setSearch] = useState('');
    const [showSearch,setShowSearch] = useState(false);
    const [cartItems,setCartItems] = useState({});
    const navigate = useNavigate();

    const addToCart = (itemId, size) => {

        if(!size){
            toast.error('Select Product Size');
            return;
        }

        setCartItems((current) => ({
            ...current,
            [itemId]: {
                ...current[itemId],
                [size]: (current[itemId]?.[size] || 0) + 1,
            },
        }));
    }

    const getCartCount = () => {
        return Object.values(cartItems).reduce((total, sizes) =>
            total + Object.values(sizes).reduce((subtotal, quantity) => subtotal + Math.max(0, quantity || 0), 0), 0);
    }

    const updateQuantity = (itemId, size, quantity) => {
        const nextQuantity = Math.max(0, Number(quantity) || 0);
        setCartItems((current) => {
            const itemSizes = current[itemId];
            if (!itemSizes || !(size in itemSizes)) return current;

            const updatedSizes = { ...itemSizes };
            if (nextQuantity === 0) delete updatedSizes[size];

            const updatedCart = { ...current };
            if (Object.keys(updatedSizes).length === 0) delete updatedCart[itemId];
            else updatedCart[itemId] = { ...updatedSizes, ...(nextQuantity > 0 ? { [size]: nextQuantity } : {}) };
            return updatedCart;
        });
    }

    const getCartAmount = () => {
        return Object.entries(cartItems).reduce((total, [itemId, sizes]) => {
            const product = products.find((entry) => entry._id === itemId);
            if (!product) return total;
            const itemQuantity = Object.values(sizes).reduce((subtotal, quantity) => subtotal + Math.max(0, quantity || 0), 0);
            return total + product.price * itemQuantity;
        }, 0);
    }

    const value = useMemo(() => ({
        products,
        currency,
        deliveryCharge,
        search,
        setSearch,
        showSearch,
        setShowSearch,
        cartItems,
        addToCart,
        getCartCount,
        updateQuantity,
        getCartAmount, 
        navigate
    }), [search, showSearch, cartItems, navigate]);

    return (
        <ShopContext.Provider value={value}>
            {children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider;
