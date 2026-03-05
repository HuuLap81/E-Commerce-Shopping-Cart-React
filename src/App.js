import { useReducer } from "react";
import "./App.css";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

// DATA
const products = [
  {
    id: "p1",
    name: "Wireless Headphones",
    price: 59.99,
    stock: 5,
    description: "Comfortable wireless headphones with long battery life.",
  },
  {
    id: "p2",
    name: "Mechanical Keyboard",
    price: 89.0,
    stock: 3,
    description: "Tactile mechanical keyboard with RGB.",
  },
  {
    id: "p3",
    name: "USB-C Charger",
    price: 19.5,
    stock: 10,
    description: "Fast charging 65W USB-C charger.",
  },
  {
    id: "p4",
    name: "Gaming Mouse",
    price: 39.99,
    stock: 2,
    description: "High-precision optical sensor gaming mouse.",
  },
  {
    id: "p5",
    name: "LCD Led24",
    price: 45.67,
    stock: 4,
    description: "100hz.",
  },
  {
    id: "p6",
    name: "Bluetooth Speaker",
    price: 29.99,
    stock: 6,
    description: "Portable Bluetooth speaker with deep bass.",
  },
  {
    id: "p7",
    name: "Webcam HD",
    price: 49.5,
    stock: 5,
    description: "1080p HD webcam for online meetings and streaming.",
  },
  {
    id: "p8",
    name: "Laptop Stand",
    price: 22.0,
    stock: 8,
    description: "Adjustable aluminum laptop stand for better posture.",
  },
  {
    id: "p9",
    name: "Wireless Mouse Pad",
    price: 15.99,
    stock: 7,
    description: "Large mouse pad with wireless charging support.",
  },
  {
    id: "p10",
    name: "External SSD 512GB",
    price: 99.99,
    stock: 3,
    description: "High-speed portable SSD with USB-C connection.",
  },
  {
    id: "p11",
    name: "Noise Cancelling Earbuds",
    price: 69.99,
    stock: 5,
    description: "True wireless earbuds with active noise cancellation.",
  },
  {
    id: "p12",
    name: "Smart Watch",
    price: 129.0,
    stock: 4,
    description: "Fitness smart watch with heart rate and sleep tracking.",
  },
  {
    id: "p13",
    name: "USB Flash Drive 128GB",
    price: 14.99,
    stock: 12,
    description: "High-speed USB 3.0 flash drive, 128GB storage.",
  },
  {
    id: "p14",
    name: "Mechanical Gaming Chair",
    price: 199.99,
    stock: 2,
    description: "Ergonomic gaming chair with adjustable armrests.",
  },
  {
    id: "p15",
    name: "Desk Lamp LED",
    price: 18.5,
    stock: 9,
    description: "LED desk lamp with adjustable brightness levels.",
  },
  {
    id: "p16",
    name: "Ethernet Cable CAT6",
    price: 7.99,
    stock: 15,
    description: "High-speed CAT6 ethernet cable (2 meters).",
  },
  {
    id: "p17",
    name: "Power Bank 20000mAh",
    price: 34.99,
    stock: 6,
    description: "High-capacity power bank with fast charging support.",
  },
  {
    id: "p18",
    name: "Wireless Presenter",
    price: 21.99,
    stock: 5,
    description: "Wireless presenter with laser pointer for presentations.",
  },
  {
    id: "p19",
    name: "Headphone Stand",
    price: 12.99,
    stock: 10,
    description: "Aluminum headphone stand for desk organization.",
  },
  {
    id: "p20",
    name: "HDMI Cable 4K",
    price: 9.5,
    stock: 20,
    description: "4K HDMI cable supporting 60Hz resolution.",
  },
];

// REDUCER
function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const exist = state.find((item) => item.id === action.payload.id);
      if (exist) {
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...state, { ...action.payload, quantity: 1 }];
    }

    case "INCREASE_QTY":
      return state.map((item) =>
        item.id === action.payload.id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );

    case "DECREASE_QTY":
      return state
        .map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0);

    case "REMOVE_ITEM":
      return state.filter((item) => item.id !== action.payload);

    case "CLEAR_CART":
      return [];

    default:
      return state;
  }
}

function App() {
  const [cart, dispatch] = useReducer(cartReducer, []);
  const DISCOUNT_RATE = 0.15;

  return (
    <div className="container mt-4">
      <h1>React Hooks Shopping Cart</h1>

      <div className="row mt-3">
        <div className="col-md-8">
          <ProductList
            products={products}
            
            onAdd={(product) => {
              const item = cart.find((i) => i.id === product.id);
              if (item && item.quantity >= product.stock) {
                return;
              }
              dispatch({ type: "ADD_ITEM", payload: product });
            }}
          />
        </div>

        <div className="col-md-4">
          <Cart
            cart={cart}
            onIncrease={(id, stock) =>
              dispatch({ type: "INCREASE_QTY", payload: { id, stock } })
            }
            onDecrease={(id) => dispatch({ type: "DECREASE_QTY", payload: id })}
            onRemove={(id) => dispatch({ type: "REMOVE_ITEM", payload: id })}
            onClear={() => dispatch({ type: "CLEAR_CART" })}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
