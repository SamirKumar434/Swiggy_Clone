import { useSelector, useDispatch } from "react-redux";
import { IncrementItems, DecrementItems } from "./CartSlicer";

// Helper function to remove last two zeros (divide by 100)
const formatPrice = (price) => (price / 100).toFixed(2);

export default function Checkout() {
  const { items } = useSelector(state => state.cartslice);
  const dispatch = useDispatch();
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = 30 * 100; // Assuming delivery fee is also in paise
  const total = subtotal + deliveryFee;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {/* Header with Swiggy Logo and Help Option */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center">
          <h1 className="text-3xl font-bold">SECURE CHECKOUT</h1>
        </div>
        <button className="text-gray-600 hover:text-orange-500 font-medium transition-colors">
          Need Help?
        </button>
      </div>
      
      <div className="flex gap-8">
        {/* Left Box (70% width) - Order Details */}
        <div className="w-[70%]">
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Your Order</h2>
            
            <div className="space-y-4">
              {items.map(item => (
                <div key={item.id} className="flex justify-between items-center border-b pb-4">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-500">Customizable</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button 
                      onClick={() => dispatch(DecrementItems(item))}
                      className="w-8 h-8 rounded-full border flex items-center justify-center hover:bg-gray-100"
                    >
                      -
                    </button>
                    <span className="w-6 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => dispatch(IncrementItems(item))}
                      className="w-8 h-8 rounded-full border flex items-center justify-center hover:bg-gray-100"
                    >
                      +
                    </button>
                    <span className="w-20 text-right">₹{formatPrice(item.price * item.quantity)}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* No-contact Delivery */}
            <div className="mt-6 pt-4 border-t">
              <div className="flex items-start space-x-3">
                <input type="checkbox" id="no-contact" className="mt-1" />
                <label htmlFor="no-contact" className="flex-1">
                  <p className="font-medium">Opt in for No-contact Delivery</p>
                  <p className="text-sm text-gray-500">
                    Unwell, or avoiding contact? Partner will safely place the order outside your door.
                  </p>
                </label>
              </div>
            </div>
          </div>

          {/* Bill Details */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Bill Details</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Item Total</span>
                <span>₹{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span>₹{formatPrice(deliveryFee)}</span>
              </div>
              <div className="border-t pt-3 mt-3 flex justify-between font-bold text-lg">
                <span>TO PAY</span>
                <span>₹{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Box (30% width) - Account, Address, Payment */}
        <div className="w-[30%] space-y-6">
          {/* Account Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-3">Account</h2>
            <p className="text-gray-600 mb-4">To place your order now, log in or sign up.</p>
            
            <div className="space-y-3">
              <button className="w-full py-2 bg-green-600 text-white rounded-md font-medium hover:bg-green-700">
                Have an account? LOG IN
              </button>
              <button className="w-full py-2 bg-green-600 text-white rounded-md font-medium hover:bg-green-700">
                New to Swiggy? SIGN UP
              </button>
            </div>
          </div>

          {/* Delivery Address */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-3">Delivery Address</h2>
            <div className="flex justify-between items-center">
              <p className="text-gray-600">Add or select address</p>
              <button className="text-green-600 font-medium">CHANGE</button>
            </div>
          </div>

          {/* Payment Options */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-3">Payment Options</h2>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <input type="radio" id="cash" name="payment" defaultChecked />
                <label htmlFor="cash">Cash on Delivery</label>
              </div>
              <div className="flex items-center space-x-3">
                <input type="radio" id="online" name="payment" />
                <label htmlFor="online">Online Payment</label>
              </div>
              <div className="flex items-center space-x-3">
                <input type="radio" id="wallet" name="payment" />
                <label htmlFor="wallet">Swiggy Money</label>
              </div>
            </div>

            <button className="w-full mt-6 py-3 bg-green-600 text-white rounded-md font-bold text-lg hover:bg-green-700">
              PLACE ORDER
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}