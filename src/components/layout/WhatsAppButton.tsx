"use client";

const WHATSAPP_NUMBER = "251914726242";

export default function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hello ZEMA! I would like to know more about your products."
  );

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact ZEMA on WhatsApp"
      title="Chat with ZEMA on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg transition-all duration-300 hover:scale-110 hover:bg-[#20BA5A] sm:bottom-8 sm:right-8 sm:h-16 sm:w-16"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-8 w-8 fill-white sm:h-9 sm:w-9"
        aria-hidden="true"
      >
        <path d="M16.02 3C8.86 3 3.04 8.81 3.04 15.97c0 2.29.6 4.52 1.75 6.49L3 29l6.7-1.75a13 13 0 0 0 6.31 1.62h.01C23.18 28.87 29 23.06 29 15.9A12.9 12.9 0 0 0 16.02 3Zm0 23.68h-.01a10.7 10.7 0 0 1-5.45-1.49l-.39-.23-3.98 1.04 1.06-3.88-.25-.4a10.67 10.67 0 0 1-1.64-5.75c0-5.9 4.8-10.7 10.7-10.7 2.86 0 5.55 1.12 7.57 3.14a10.64 10.64 0 0 1 3.13 7.58c0 5.9-4.8 10.69-10.74 10.69Zm5.87-8.01c-.32-.16-1.9-.94-2.2-1.05-.3-.1-.51-.16-.73.16-.22.32-.84 1.05-1.03 1.27-.19.22-.38.24-.7.08-.32-.16-1.35-.5-2.58-1.6-.95-.84-1.6-1.89-1.79-2.21-.19-.32-.02-.5.14-.66.15-.14.32-.38.48-.57.16-.19.21-.32.32-.54.1-.21.05-.4-.03-.57-.08-.16-.73-1.75-1-2.4-.26-.62-.53-.54-.73-.55h-.62c-.21 0-.56.08-.86.4-.3.32-1.13 1.1-1.13 2.68 0 1.59 1.16 3.12 1.32 3.34.16.21 2.28 3.48 5.53 4.88.77.33 1.37.53 1.84.68.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.14-.29-.22-.61-.38Z" />
      </svg>
    </a>
  );
}