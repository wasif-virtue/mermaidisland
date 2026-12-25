import { createContext, useEffect, useMemo, useState } from 'react'
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'

export const ShopContext = createContext()

const ShopContextProvider = ({ children }) => {

    const currency = 'Rs.';
    const deliveryCharge = 200;
    const backendUrl = import.meta.env.VITE_BACKEND_URL 
    const [search,setSearch] = useState('');
    const [showSearch,setShowSearch] = useState(false);
    const [products, setProducts] = useState([]);
    const [token, setToken] = useState('');
    const [cartItems,setCartItems] = useState({});
    const navigate = useNavigate();

    const addToCart = async (itemId, size, color) => {

        if(!size){
            toast.error('Select Product Size');
            return;
        }
        if(!color){
            toast.error('Select a product colour');
            return;
        }

        setCartItems((current) => ({
            ...current,
            [itemId]: {
                ...current[itemId],
                [size]: {
                    ...current[itemId]?.[size],
                    [color]: (current[itemId]?.[size]?.[color] || 0) + 1,
                },
            },
        }));

        if (token) {
            try {
                const { data } = await axios.post(
                    backendUrl + '/api/cart/add',
                    { itemId, size, color },
                    { headers: { token } }
                );
                if (!data.success) throw new Error(data.message || 'Could not save cart');

            } catch (error) {
                setCartItems((current) => {
                    const colors = { ...current[itemId]?.[size] };
                    if (!colors[color]) return current;
                    if (colors[color] === 1) delete colors[color];
                    else colors[color] -= 1;

                    const sizes = { ...current[itemId] };
                    if (Object.keys(colors).length) sizes[size] = colors;
                    else delete sizes[size];

                    const cart = { ...current };
                    if (Object.keys(sizes).length) cart[itemId] = sizes;
                    else delete cart[itemId];
                    return cart;
                });
                toast.error(error.response?.data?.message || error.message || 'Could not save cart');
            }
        }
    }

    const getCartCount = () => {
        return Object.values(cartItems).reduce((total, sizes) =>
            total + Object.values(sizes).reduce((sizeTotal, colors) =>
                sizeTotal + Object.values(colors).reduce((colorTotal, quantity) => colorTotal + Math.max(0, quantity || 0), 0), 0), 0);
    }

    const updateQuantity = async (itemId, size, color, quantity) => {
        const nextQuantity = Math.max(0, Number(quantity) || 0);
        const previousQuantity = cartItems[itemId]?.[size]?.[color] || 0;
        if (!previousQuantity || nextQuantity === previousQuantity) return;

        setCartItems((current) => {
            const itemSizes = current[itemId];
            const itemColors = itemSizes?.[size];
            if (!itemColors || !(color in itemColors)) return current;

            const updatedColors = { ...itemColors };
            if (nextQuantity === 0) delete updatedColors[color];
            else updatedColors[color] = nextQuantity;

            const updatedSizes = { ...itemSizes };
            if (Object.keys(updatedColors).length === 0) delete updatedSizes[size];
            else updatedSizes[size] = updatedColors;

            const updatedCart = { ...current };
            if (Object.keys(updatedSizes).length === 0) delete updatedCart[itemId];
            else updatedCart[itemId] = updatedSizes;
            return updatedCart;
        });

        if (token) {
            try {
                const { data } = await axios.post(
                    backendUrl + '/api/cart/update',
                    { itemId, size, color, quantity: nextQuantity },
                    { headers: { token } }
                );
                if (!data.success) throw new Error(data.message || 'Could not update cart');
            } catch (error) {
                setCartItems((current) => {
                    if ((current[itemId]?.[size]?.[color] || 0) !== nextQuantity) return current;
                    return {
                        ...current,
                        [itemId]: {
                            ...current[itemId],
                            [size]: { ...current[itemId]?.[size], [color]: previousQuantity },
                        },
                    };
                });
                toast.error(error.response?.data?.message || error.message || 'Could not update cart');
            }
        }
    }

    const getCartAmount = () => {
        return Object.entries(cartItems).reduce((total, [itemId, sizes]) => {
            const product = products.find((entry) => entry._id === itemId);
            if (!product) return total;
            const itemQuantity = Object.values(sizes).reduce((sizeTotal, colors) =>
                sizeTotal + Object.values(colors).reduce((colorTotal, quantity) => colorTotal + Math.max(0, quantity || 0), 0), 0);
            return total + product.price * itemQuantity;
        }, 0);
    }

    const getProductsData = async () => {
        try {
            
            const response = await axios.get(backendUrl + '/api/product/list')
            if (response.data.success) {
                setProducts(response.data.products)
            } else {
                toast.error(response.data.message)
            }
            

        } catch (error) {
            console.log(error);
            toast.error(error.message)
            
        }
    }

    const getUserCart = async (token) => {
        try {
            const response = await axios.post(backendUrl + '/api/cart/get',{},{headers: {token}})
            if (response.data.success) {
                setCartItems(response.data.cartData)
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message)
        }
    }

    useEffect(()=>{
        getProductsData()
    },[])

    useEffect(()=>{
        if (!token && localStorage.getItem('token')) {
            setToken(localStorage.getItem('token'))
            getUserCart(localStorage.getItem('token'))
        }
    },[])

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
        setCartItems,
        navigate,
        backendUrl,
        setToken,
         token
    }), [products, search, showSearch, cartItems, token, navigate]);

    return (
        <ShopContext.Provider value={value}>
            {children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider;
