import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { ShoppingCart, CameraIcon, Mail, Phone } from "lucide-react";
import { Cart } from "../Pages/Cart";


import { useCart } from "../context/CartContext";

export const Layout = () => {
    const { itemCount } = useCart();
    const location = useLocation();
    const navigate = useNavigate();

    const isLoginPage = location.pathname === "/login";
    const isAdminPage = location.pathname.startsWith("/admin");

    // Login and admin pages use their own layouts.
    if (isLoginPage || isAdminPage) {
        return <Outlet />;
    }

    return (
        <div className="flex min-h-screen flex-col bg-[#fffdf8]">

            {/* Header */}

            {/* Header */}
            <header className="sticky top-0 z-40 h-[88px] shrink-0 border-b border-[#073f7012] bg-[#fffdf8]">

                <div className="relative mx-auto flex h-full max-w-7xl items-center justify-between px-6 sm:px-10">

                    {/* Centered Logo */}
                    <button
                        type="button"
                        onClick={() => navigate("/cart")}
                        aria-label="Go to homepage"
                        className="absolute left-1/2 -translate-x-1/2"
                    >
                        <img
                            src="https://i.postimg.cc/Kj3zVJ4Y/Salt-logo1.png"
                            alt="SALT"
                            className="h-28 w-auto object-contain"
                        />
                    </button>

                    {/* Shopping Cart */}
                    <button
                        type="button"
                        onClick={() => navigate("/cart")}
                        aria-label={`Shopping cart with ${itemCount} items`}
                        className="relative ml-auto flex h-10 w-10 items-center justify-center text-[#073f70] transition hover:opacity-70"
                    >
                        <ShoppingCart size={22} strokeWidth={1.7} />

                        <span className="absolute right-0 top-0 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#073f70] px-1 text-[9px] font-medium text-white">
                            {itemCount}
                        </span>
                    </button>

                </div>
            </header>


            {/* Page Content */}
            <main className="flex-1">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="border-t border-[#073f7012] bg-[#fffdf8]">

                <div className="mx-auto max-w-7xl px-6 py-9 sm:px-10">

                    {/* Brand */}
                    <div>
                        <h3 className="text-xl font-semibold tracking-[0.18em] text-[#073f70]">
                            SALT
                        </h3>

                        <p className="mt-1 text-xs text-[#073f70]/60">
                            Good food. Good moments.
                        </p>
                    </div>

                    {/* Contact Information */}
                    <div className="mt-6 flex flex-col gap-3">

                        {/* Email */}
                        <a
                            href="mailto:@salt.com"
                            className="flex items-center gap-3 text-sm text-[#073f70]/75 transition hover:text-[#073f70]"
                        >
                            <Mail size={17} strokeWidth={1.7} />
                            <span>@salt.com</span>
                        </a>

                        {/* Phone */}
                        <a
                            href="tel:+96181984172"
                            className="flex items-center gap-3 text-sm text-[#073f70]/75 transition hover:text-[#073f70]"
                        >
                            <Phone size={17} strokeWidth={1.7} />
                            <span>+961 81 984 172</span>
                        </a>

                        {/* Social Media */}
                        <a
                            href="https://www.instagram.com/your-account"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Social media"
                            className="flex w-fit items-center gap-3 text-sm text-[#073f70]/75 transition hover:text-[#073f70]"
                        >
                            <CameraIcon size={18} strokeWidth={1.7} />
                            <span>Follow us</span>
                        </a>

                    </div>

                </div>

                {/* Copyright */}
                <div className="border-t border-[#073f7012] px-6 py-4 sm:px-10">
                    <div className="mx-auto max-w-7xl">
                        <p className="text-left text-[11px] text-[#073f70]/50">
                            © {new Date().getFullYear()} SALT Restaurant. All rights reserved.
                        </p>
                    </div>
                </div>

            </footer>

        </div>
    );
};
