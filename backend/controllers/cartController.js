import userModel from '../models/userModel.js';

// Cart shape: { [itemId]: { [size]: { [color]: quantity } } }
const addToCart = async (req, res) => {
    try {
        const { userId, itemId, size, color } = req.body;
        if (!itemId || !size || !color) {
            return res.json({ success: false, message: 'Product, size and colour are required' });
        }

        const userData = await userModel.findById(userId);
        if (!userData) return res.json({ success: false, message: 'User not found' });

        const cartData = { ...userData.cartData };
        const itemSizes = { ...cartData[itemId] };
        const sizeColors = itemSizes[size] || {};
        if (typeof sizeColors !== 'object') {
            return res.json({ success: false, message: 'This cart item needs a colour before it can be updated' });
        }
        itemSizes[size] = { ...sizeColors, [color]: (sizeColors[color] || 0) + 1 };
        cartData[itemId] = itemSizes;

        await userModel.findByIdAndUpdate(userId, { cartData });
        res.json({ success: true, message: 'Added To Cart' });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

const updateCart = async (req, res) => {
    try {
        const { userId, itemId, size, color, quantity } = req.body;
        const nextQuantity = Number(quantity);
        if (!itemId || !size || !color || quantity == null || !Number.isInteger(nextQuantity) || nextQuantity < 0) {
            return res.json({ success: false, message: 'Provide a product, size, colour and valid quantity' });
        }

        const userData = await userModel.findById(userId);
        if (!userData) return res.json({ success: false, message: 'User not found' });

        const cartData = { ...userData.cartData };
        const itemSizes = { ...cartData[itemId] };
        const sizeColors = itemSizes[size];
        if (!sizeColors || typeof sizeColors !== 'object' || !(color in sizeColors)) {
            return res.json({ success: false, message: 'Cart item not found' });
        }

        const updatedColors = { ...sizeColors };
        if (nextQuantity === 0) delete updatedColors[color];
        else updatedColors[color] = nextQuantity;

        if (Object.keys(updatedColors).length) itemSizes[size] = updatedColors;
        else delete itemSizes[size];
        if (Object.keys(itemSizes).length) cartData[itemId] = itemSizes;
        else delete cartData[itemId];

        await userModel.findByIdAndUpdate(userId, { cartData });
        res.json({ success: true, message: 'Cart Updated' });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

const getUserCart = async (req, res) => {
    try {
        const { userId } = req.body;
        const userData = await userModel.findById(userId);
        if (!userData) return res.json({ success: false, message: 'User not found' });

        res.json({ success: true, cartData: userData.cartData || {} });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

export { addToCart, updateCart, getUserCart };
