import React from "react";

export function WhatsAppIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.04 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.16 12.04 20.16C10.66 20.16 9.3 19.81 8.1 19.14L7.81 18.97L4.69 19.79L5.52 16.75L5.33 16.45C4.6 15.28 4.21 13.62 4.21 11.91C4.21 7.37 7.91 3.67 12.04 3.67ZM8.84 7.38C8.65 7.38 8.35 7.45 8.1 7.72C7.85 7.99 7.15 8.65 7.15 9.99C7.15 11.33 8.13 12.62 8.27 12.81C8.41 13 10.19 15.75 12.92 16.92C13.56 17.2 14.07 17.37 14.46 17.5C15.11 17.71 15.7 17.68 16.16 17.61C16.68 17.53 17.75 16.96 17.97 16.33C18.2 15.7 18.2 15.16 18.13 15.05C18.06 14.94 17.87 14.87 17.59 14.73C17.31 14.59 15.93 13.91 15.68 13.82C15.42 13.72 15.23 13.67 15.05 13.95C14.86 14.23 14.33 14.87 14.17 15.05C14.01 15.24 13.85 15.26 13.57 15.12C13.29 14.98 12.39 14.68 11.32 13.73C10.49 12.99 9.93 12.07 9.77 11.79C9.61 11.51 9.75 11.36 9.89 11.22C10.02 11.09 10.18 10.88 10.32 10.72C10.46 10.56 10.51 10.44 10.6 10.26C10.69 10.07 10.65 9.91 10.58 9.77C10.51 9.63 9.95 8.26 9.72 7.71C9.5 7.17 9.27 7.24 9.1 7.24C8.94 7.23 8.75 7.23 8.56 7.23L8.84 7.38Z" />
    </svg>
  );
}

export function FloatingWhatsApp() {
  const whatsappUrl =
    "https://wa.me/918956410826?text=Hello%20The%20Colour%20Galaxy,%20I%20would%20like%20to%20enquire%20about%20your%20products.";

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full transition-transform duration-300 hover:scale-110 active:scale-95 group focus:outline-none focus:ring-4 focus:ring-[#25D366]/40 animate-wa-float"
      aria-label="Chat with us on WhatsApp"
      title="Chat on WhatsApp"
    >
      <WhatsAppIcon className="w-8 h-8 transition-transform duration-300 group-hover:scale-110" />
    </a>
  );
}
