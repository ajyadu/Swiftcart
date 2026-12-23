import {createContext, useContext, useState} from "react";

const CartContext = createContext();

export const CartProvider = ({children}) => {
    const [cartItems, setCartItems] = useState([]);

    // const addToCart = (product) => {
    //     setCartItems((prevCartItems) => [...prevCartItems, product]);
    // };

    const addToCart = (product) => {
    setCartItems((prevCartItems) => {

        const existingProduct = prevCartItems.find(
            (item) => item.id === product.id
        );

        if (existingProduct) {
            return prevCartItems.map((item) =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            );
        }
        return [...prevCartItems, { ...product, quantity: 1 }];
    });
};

    const removeFromCart = (productId) => {
        setCartItems((prevCartItems) =>
            prevCartItems.filter((item) => item.id !== productId)
        );
    };

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    return useContext(CartContext);
};