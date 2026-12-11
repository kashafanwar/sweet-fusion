import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/formatPrice";
import { submitOrder } from "../services/api";

const initialCustomer = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  postalCode: "",
};

const Checkout = () => {
  const navigate = useNavigate();
  const { items, subtotal, deliveryFee, total, clearCart, saveOrderConfirmation } =
    useCart();

  const [customer, setCustomer] = useState(initialCustomer);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!customer.fullName.trim() || customer.fullName.trim().length < 2) {
      nextErrors.fullName = "Full name is required.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!/^[+]?[\d\s()-]{10,18}$/.test(customer.phone.trim())) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    if (!customer.address.trim() || customer.address.trim().length < 5) {
      nextErrors.address = "Complete delivery street address is required.";
    }
    if (!customer.city.trim() || customer.city.trim().length < 2) {
      nextErrors.city = "City is required.";
    }
    if (!customer.postalCode.trim() || customer.postalCode.trim().length < 3) {
      nextErrors.postalCode = "Postal code is required.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setCustomer((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handlePlaceOrder = async (event) => {
    event.preventDefault();
    if (items.length === 0) return;
    if (!validate()) return;

    setSubmitting(true);

    const payload = {
      customer,
      items: items.map((item) => ({
        productId: item.productId,
        name: item.name,
        variant: item.variant,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
      })),
    };

    let confirmedOrder = {
      orderNumber: `SF-${Date.now().toString().slice(-6)}`,
      customer,
      items: payload.items,
      subtotal,
      deliveryFee,
      total,
      paymentMethod: "cash_on_delivery",
      createdAt: new Date().toISOString(),
    };

    try {
      const response = await submitOrder(payload);
      if (response?.data?.order) {
        confirmedOrder = response.data.order;
      }
    } catch {
      confirmedOrder.offlineFallback = true;
    }

    saveOrderConfirmation(confirmedOrder);
    clearCart();
    setSubmitting(false);
    navigate("/order-confirmation");
  };

  if (items.length === 0) {
    return (
      <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#FFF4E5] px-6 pt-24 text-center">
        <h1 className="text-3xl font-bold text-[#2B160F]">Your Cart Is Empty</h1>
        <p className="mt-2 max-w-md text-sm text-[#5A3022]">
          Please add at least one dessert to your bag before proceeding to checkout.
        </p>
        <Link
          to="/shop"
          className="mt-6 rounded-full bg-[#2B160F] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#FFF4E5]"
        >
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF4E5] pt-28 pb-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-14">
        <div className="border-b border-[#EAD8C3] pb-6">
          <p className="text-xs font-bold uppercase tracking-[0.26em] text-[#B87945]">
            Final Step
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-[#2B160F] sm:text-4xl">
            Checkout
          </h1>
        </div>

        <form
          onSubmit={handlePlaceOrder}
          noValidate
          className="mt-10 grid gap-10 lg:grid-cols-12"
        >
          <div className="space-y-8 lg:col-span-7">
            <div className="rounded-2xl border border-[#EAD8C3] bg-white p-6 shadow-xs sm:p-8">
              <h2 className="text-lg font-bold uppercase tracking-wider text-[#2B160F]">
                Delivery Details
              </h2>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-[#5A3022]">
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={customer.fullName}
                    onChange={handleChange}
                    placeholder="Ayesha Khan"
                    className="mt-2 w-full rounded-xl border border-[#EAD8C3] bg-[#FFF4E5]/45 px-4 py-3 text-sm text-[#2B160F] focus:border-[#B87945] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-[#5A3022]">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={customer.email}
                    onChange={handleChange}
                    placeholder="ayesha@example.com"
                    className="mt-2 w-full rounded-xl border border-[#EAD8C3] bg-[#FFF4E5]/45 px-4 py-3 text-sm text-[#2B160F] focus:border-[#B87945] focus:outline-none"
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-[#5A3022]">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={customer.phone}
                    onChange={handleChange}
                    placeholder="03001234567"
                    className="mt-2 w-full rounded-xl border border-[#EAD8C3] bg-[#FFF4E5]/45 px-4 py-3 text-sm text-[#2B160F] focus:border-[#B87945] focus:outline-none"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="address" className="block text-xs font-bold uppercase tracking-wider text-[#5A3022]">
                    Delivery Address
                  </label>
                  <input
                    id="address"
                    name="address"
                    type="text"
                    value={customer.address}
                    onChange={handleChange}
                    placeholder="House, street, neighborhood"
                    className="mt-2 w-full rounded-xl border border-[#EAD8C3] bg-[#FFF4E5]/45 px-4 py-3 text-sm text-[#2B160F] focus:border-[#B87945] focus:outline-none"
                  />
                  {errors.address && (
                    <p className="mt-1 text-xs text-red-700">{errors.address}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="city" className="block text-xs font-bold uppercase tracking-wider text-[#5A3022]">
                    City
                  </label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    value={customer.city}
                    onChange={handleChange}
                    placeholder="Faisalabad"
                    className="mt-2 w-full rounded-xl border border-[#EAD8C3] bg-[#FFF4E5]/45 px-4 py-3 text-sm text-[#2B160F] focus:border-[#B87945] focus:outline-none"
                  />
                  {errors.city && <p className="mt-1 text-xs text-red-700">{errors.city}</p>}
                </div>

                <div>
                  <label htmlFor="postalCode" className="block text-xs font-bold uppercase tracking-wider text-[#5A3022]">
                    Postal Code
                  </label>
                  <input
                    id="postalCode"
                    name="postalCode"
                    type="text"
                    value={customer.postalCode}
                    onChange={handleChange}
                    placeholder="37300"
                    className="mt-2 w-full rounded-xl border border-[#EAD8C3] bg-[#FFF4E5]/45 px-4 py-3 text-sm text-[#2B160F] focus:border-[#B87945] focus:outline-none"
                  />
                  {errors.postalCode && (
                    <p className="mt-1 text-xs text-red-700">{errors.postalCode}</p>
                  )}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#EAD8C3] bg-white p-6 shadow-xs sm:p-8">
              <h2 className="text-lg font-bold uppercase tracking-wider text-[#2B160F]">
                Payment Method
              </h2>
              <div className="mt-4 flex items-center justify-between rounded-xl border-2 border-[#2B160F] bg-[#FFF4E5] px-5 py-4">
                <div>
                  <p className="text-sm font-bold text-[#2B160F]">Cash on Delivery</p>
                  <p className="text-xs text-[#5A3022]">
                    Pay conveniently upon receiving your freshly prepared order.
                  </p>
                </div>
                <span className="h-4 w-4 rounded-full border-4 border-[#2B160F] bg-[#B87945]" />
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-28 rounded-2xl border border-[#EAD8C3] bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-lg font-bold uppercase tracking-wider text-[#2B160F]">
                Order Summary
              </h2>

              <div className="mt-5 max-h-72 space-y-3.5 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-3 border-b border-[#EAD8C3]/60 pb-3 text-sm"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-12 w-12 rounded-lg bg-[#FFF4E5] object-contain p-1"
                      />
                      <div>
                        <p className="font-bold text-[#2B160F]">{item.name}</p>
                        <p className="text-xs text-[#5A3022]">
                          {item.variant} × {item.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="font-bold text-[#2B160F]">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 space-y-2.5 border-b border-[#EAD8C3] pb-4 text-sm">
                <div className="flex justify-between text-[#5A3022]">
                  <span>Subtotal</span>
                  <span className="font-bold text-[#2B160F]">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#5A3022]">
                  <span>Delivery Fee</span>
                  <span className="font-bold text-[#2B160F]">
                    {deliveryFee === 0 ? "Free" : formatPrice(deliveryFee)}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex justify-between text-xl font-extrabold text-[#2B160F]">
                <span>Final Total</span>
                <span>{formatPrice(total)}</span>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 w-full rounded-full bg-[#2B160F] py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#FFF4E5] transition-colors hover:bg-[#B87945] hover:text-[#2B160F] disabled:opacity-60"
              >
                {submitting ? "Confirming Order..." : "Place Order"}
              </button>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
