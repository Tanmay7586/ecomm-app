import { ChevronDownIcon } from "@heroicons/react/16/solid";
import { useSelector, useDispatch } from "react-redux";
import {
  incrementQuantity,
  decrementQuantity,
  selectCartItems,
} from "../../features/cart/cartSlice";
import { Link } from "react-router-dom";

const addresses = [
  {
    name: "John Wick",
    street: "11th Main",
    city: "Delhi",
    pinCode: 110001,
    state: "Delhi",
    phone: 12312321331,
  },
  {
    name: "John Doe",
    street: "15th Main",
    city: "Bangalore",
    pinCode: 560034,
    state: "Karnataka",
    phone: 123123123,
  },
];

const products = [
  {
    id: 1,
    name: "Throwback Hip Bag",
    href: "#",
    color: "Salmon",
    price: "$90.00",
    imageSrc:
      "https://tailwindcss.com/plus-assets/img/ecommerce-images/shopping-cart-page-04-product-01.jpg",
    imageAlt:
      "Salmon orange fabric pouch with match zipper, gray zipper pull, and adjustable hip belt.",
  },
  {
    id: 2,
    name: "Medium Stuff Satchel",
    href: "#",
    color: "Blue",
    price: "$32.00",
    imageSrc:
      "https://tailwindcss.com/plus-assets/img/ecommerce-images/shopping-cart-page-04-product-02.jpg",
    imageAlt:
      "Front of satchel with blue canvas body, black straps and handle, drawstring top, and front zipper pouch.",
  },
  {
    id: 3,
    name: "Zip Tote Basket",
    href: "#",
    color: "White and black",
    price: "$140.00",
    imageSrc:
      "https://tailwindcss.com/plus-assets/img/ecommerce-images/shopping-cart-page-04-product-03.jpg",
    imageAlt:
      "Front of zip tote bag with white canvas, black canvas straps and handle, and black zipper pulls.",
  },
];

export default function CheckoutPage() {
  const items = useSelector(selectCartItems);
  const dispatch = useDispatch();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        {/* LEFT SIDE: Checkout Form */}
        <div className="lg:col-span-3 space-y-8">
          <form className="bg-white p-6 rounded-lg shadow-sm space-y-8">
            <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>

            {/* Personal Information */}
            <div className="space-y-6 border-b pb-6">
              <h2 className="text-lg font-semibold text-gray-900">
                Personal Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
                <div className="sm:col-span-3">
                  <label
                    htmlFor="first-name"
                    className="block text-sm font-medium text-gray-900"
                  >
                    First name
                  </label>
                  <input
                    type="text"
                    name="first-name"
                    id="first-name"
                    autoComplete="given-name"
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label
                    htmlFor="last-name"
                    className="block text-sm font-medium text-gray-900"
                  >
                    Last name
                  </label>
                  <input
                    type="text"
                    name="last-name"
                    id="last-name"
                    autoComplete="family-name"
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  />
                </div>
                <div className="sm:col-span-4">
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-900"
                  >
                    Email address
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    autoComplete="email"
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label
                    htmlFor="country"
                    className="block text-sm font-medium text-gray-900"
                  >
                    Country
                  </label>
                  <div className="relative mt-1">
                    <select
                      id="country"
                      name="country"
                      autoComplete="country-name"
                      className="block w-full rounded-md border border-gray-300 bg-white py-2 pl-3 pr-10 text-gray-900 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                    >
                      <option>United States</option>
                      <option>Canada</option>
                      <option>Mexico</option>
                    </select>
                  </div>
                </div>
                <div className="col-span-full">
                  <label
                    htmlFor="street-address"
                    className="block text-sm font-medium text-gray-900"
                  >
                    Street address
                  </label>
                  <input
                    type="text"
                    name="street-address"
                    id="street-address"
                    autoComplete="street-address"
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="city"
                    className="block text-sm font-medium text-gray-900"
                  >
                    City
                  </label>
                  <input
                    type="text"
                    name="city"
                    id="city"
                    autoComplete="address-level2"
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="region"
                    className="block text-sm font-medium text-gray-900"
                  >
                    State / Province
                  </label>
                  <input
                    type="text"
                    name="region"
                    id="region"
                    autoComplete="address-level1"
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="postal-code"
                    className="block text-sm font-medium text-gray-900"
                  >
                    ZIP / Postal code
                  </label>
                  <input
                    type="text"
                    name="postal-code"
                    id="postal-code"
                    autoComplete="postal-code"
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-4 pt-4">
                <button
                  type="button"
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900"
                >
                  Reset
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700"
                >
                  Add Address
                </button>
              </div>
            </div>

            {/* Address Selection */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-gray-900">Address</h2>
              <p className="text-sm text-gray-500">
                Choose from existing address
              </p>

              <ul className="space-y-3">
                {addresses.map((address, idx) => (
                  <li
                    key={idx}
                    className="flex justify-between gap-4 p-4 border border-gray-200 rounded-lg items-center"
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="address"
                        className="h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          {address.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {address.street}
                        </p>
                        <p className="text-xs text-gray-500">
                          {address.pinCode}
                        </p>
                      </div>
                    </div>
                    <div className="text-right text-sm">
                      <p className="text-gray-900">Phone: {address.phone}</p>
                      <p className="text-gray-500">{address.city}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Payment */}
            <fieldset className="space-y-4">
              <legend className="text-sm font-semibold text-gray-900">
                Payment Methods
              </legend>
              <p className="text-sm text-gray-500">Choose one payment method</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    id="cash"
                    name="payment"
                    type="radio"
                    defaultChecked
                    className="h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <label htmlFor="cash" className="text-gray-900 text-sm">
                    Cash
                  </label>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    id="card"
                    name="payment"
                    type="radio"
                    className="h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <label htmlFor="card" className="text-gray-900 text-sm">
                    Card
                  </label>
                </div>
              </div>
            </fieldset>
          </form>
        </div>

        {/* RIGHT SIDE: Cart */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-sm space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Cart</h2>
            <ul className="divide-y divide-gray-200 space-y-4">
              {products.map((product) => {
                const cartItem = items.find((i) => i.id === product.id);
                const quantity = cartItem ? cartItem.quantity : 0;

                return (
                  <li key={product.id} className="flex gap-4">
                    <img
                      src={product.imageSrc}
                      alt={product.imageAlt}
                      className="w-24 h-24 object-cover rounded-md border border-gray-200"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between">
                          <h3 className="text-gray-900">{product.name}</h3>
                          <p className="text-gray-900">{product.price}</p>
                        </div>
                        <p className="text-sm text-gray-500">{product.color}</p>
                      </div>
                      <div className="flex justify-between items-center mt-2">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              dispatch(decrementQuantity(product.id))
                            }
                            disabled={quantity <= 0}
                            className="px-2 py-1 bg-gray-100 rounded hover:bg-gray-200"
                          >
                            -
                          </button>
                          <input
                            type="text"
                            readOnly
                            value={quantity}
                            className="w-10 text-center border rounded border-gray-300"
                          />
                          <button
                            onClick={() =>
                              dispatch(incrementQuantity(product.id))
                            }
                            disabled={quantity >= 15}
                            className="px-2 py-1 bg-gray-100 rounded hover:bg-gray-200"
                          >
                            +
                          </button>
                        </div>
                        <button className="text-indigo-600 hover:text-indigo-500 text-sm">
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="border-t border-gray-200 pt-4 space-y-4">
              <div className="flex justify-between text-gray-900 font-medium">
                <p>Subtotal</p>
                <p>$262.00</p>
              </div>
              <p className="text-sm text-gray-500">
                Shipping and taxes calculated at checkout.
              </p>
              <Link
                to="#"
                className="block text-center bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 rounded"
              >
                Make Payment
              </Link>
              <Link
                to="/"
                className="block text-center text-indigo-600 hover:text-indigo-700 text-sm"
              >
                Continue Shopping &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
