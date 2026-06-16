import React from "react";

function Contact() {
  return (
    <div className="w-full min-h-screen bg-black text-white p-10 pt-28 bg-gradient-to-b from-black via-gray-900 to-black">

      <h1 className="text-4xl font-bold mb-4 text-center">Men Bilan Bog'lanish</h1>
      <p className="text-gray-400 mb-10 text-center">
        Men bilan bog'lanish uchun quyidagi ma'lumotlardan foydalaning:
      </p>

      <div className="grid md:grid-cols-2 gap-50 max-w-5xl mx-auto ">

        <div className="ml-[1px]">
          <h2 className="text-2xl font-semibold mb-4">Xabar yuborish</h2>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Ismingiz"
              className="w-full p-3 bg-gray-900 rounded border border-gray-700 focus:outline-none"
            />

            <input
              type="email"
              placeholder="Emailingiz"
              className="w-full p-3 bg-gray-900 rounded border border-gray-700 focus:outline-none"
            />

            <textarea
              placeholder="Xabaringiz"
              rows="5"
              className="w-full p-3 bg-gray-900 rounded border border-gray-700 focus:outline-none"
            ></textarea>

            <button
              type="button"
              className="bg-white text-black px-6 py-2 rounded font-bold hover:bg-gray-200 transition"
            >
              Yuborish
            </button>
          </form>
        </div>

        <div>

          <div className="space-y-4 mt-[70px]">

            <a
              href="https://t.me/iibbrraaggiimmoovv"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 border border-gray-700 rounded-lg hover:shadow-md transition"
            >
              <span className="text-2xl">📩</span>
              <div>
                <p className="font-semibold">Telegram</p>
                <p className="text-gray-400 text-sm">@iibbrraaggiimmoovv</p>
              </div>
            </a>

            <a
              href="tel:+998901234567"
              className="flex items-center gap-3 p-4 border border-gray-700 rounded-lg hover:shadow-md transition"
            >
              <span className="text-2xl">📞</span>
              <div>
                <p className="font-semibold">Telefon raqam</p>
                <p className="text-gray-400 text-sm">+998 90 123 45 67</p>
              </div>
            </a>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Contact;