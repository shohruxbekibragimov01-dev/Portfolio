import React from "react";

function Skills() {
  return (
    <div className="w-full min-h-screen bg-black text-white p-10 pt-28 bg-gradient-to-b from-black via-gray-900 to-black">

      <h1 className="text-4xl font-bold mb-10">Mening ko'nikmalarim:</h1>

      <h2 className="text-xl font-bold tracking-[4px] mb-6 text-gray-300">
       Hozirgi foydalanish
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-12">

        <div className="bg-white text-black rounded-xl shadow-md p-6 text-center hover:scale-105 transition">
          <img className="w-14 mx-auto" src="https://cdn-icons-png.flaticon.com/512/732/732212.png" />
          <p className="mt-3 font-semibold">HTML5</p>
        </div>

        <div className="bg-white text-black rounded-xl shadow-md p-6 text-center hover:scale-105 transition">
          <img className="w-14 mx-auto" src="https://cdn-icons-png.flaticon.com/512/732/732190.png" />
          <p className="mt-3 font-semibold">CSS3</p>
        </div>

        <div className="bg-white text-black rounded-xl shadow-md p-6 text-center hover:scale-105 transition">
          <img className="w-14 mx-auto" src="https://cdn-icons-png.flaticon.com/512/919/919831.png" />
          <p className="mt-3 font-semibold">SASS</p>
        </div>

        <div className="bg-white text-black rounded-xl shadow-md p-6 text-center hover:scale-105 transition">
          <img className="w-14 mx-auto" src="https://cdn-icons-png.flaticon.com/512/5968/5968292.png" />
          <p className="mt-3 font-semibold">JAVASCRIPT</p>
        </div>

      </div>

      <h2 className="text-xl font-bold tracking-[4px] mb-6 text-gray-300">
       O'rganishlar
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-12">

        <div className="bg-white text-black rounded-xl shadow-md p-6 text-center hover:scale-105 transition">
          <img className="w-14 mx-auto" src="https://cdn-icons-png.flaticon.com/512/919/919825.png" />
          <p className="mt-3 font-semibold">NODEJS</p>
        </div>

        <div className="bg-white text-black rounded-xl shadow-md p-6 text-center hover:scale-105 transition">
          <img className="w-14 mx-auto" src="https://cdn-icons-png.flaticon.com/512/919/919836.png" />
          <p className="mt-3 font-semibold">MYSQL</p>
        </div>

        <div className="bg-white text-black rounded-xl shadow-md p-6 text-center hover:scale-105 transition">
          <img className="w-14 mx-auto" src="https://cdn-icons-png.flaticon.com/512/919/919836.png" />
          <p className="mt-3 font-semibold">MONGODB</p>
        </div>

        <div className="bg-white text-black rounded-xl shadow-md p-6 text-center hover:scale-105 transition">
          <img className="w-14 mx-auto" src="https://cdn-icons-png.flaticon.com/512/919/919832.png" />
          <p className="mt-3 font-semibold">TYPESCRIPT</p>
        </div>

      </div>

      <h2 className="text-xl font-bold tracking-[4px] mb-6 text-gray-300">
        Boshqa ko'nikmalar:
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">

        <div className="bg-white text-black rounded-xl shadow-md p-6 text-center">
          <p className="text-lg">🇬🇧 ENGLISH C1/C2</p>
        </div>

        <div className="bg-white text-black rounded-xl shadow-md p-6 text-center">
          <p className="text-lg">🇪🇸 SPANISH B1/B2</p>
        </div>

        <div className="bg-white text-black rounded-xl shadow-md p-6 text-center font-bold">
          C++
        </div>

        <div className="bg-white text-black rounded-xl shadow-md p-6 text-center font-bold">
          C
        </div>

      </div>

    </div>
  );
}

export default Skills;