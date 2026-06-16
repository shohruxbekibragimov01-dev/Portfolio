import React from "react";

function AboutMe() {
  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white flex items-center justify-center px-6 py-20">

      <div className="max-w-4xl w-full bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-10 shadow-xl">

        <h1 className="text-4xl md:text-5xl font-bold text-center mb-8">
          Men Haqimda
        </h1>

        <div className="space-y-5 text-gray-300 leading-relaxed text-[15px] md:text-base">

          <p>
            Mening asosiy maqsadim — IT va moliya sohalarini birlashtirgan holda rivojlanish
            va kelajakda shu ikki yo‘nalishda ham chuqur bilimga ega bo‘lgan professional
            mutaxassis bo‘lib yetishishdir.
          </p>

          <p>
            Hozirda men front-end development yo‘nalishini o‘rganib boryapman va HTML, CSS,
            JavaScript, TailwindCSS hamda React texnologiyalari yordamida zamonaviy, tezkor
            va foydalanuvchiga qulay web ilovalar yaratishga harakat qilaman.
          </p>

          <p>
            Shu bilan birga, men moliya sohasiga ham katta qiziqish bildiraman. Ayniqsa bank
            tizimlari, raqamli to‘lovlar va fintech yo‘nalishlari meni juda qiziqtiradi.
          </p>

          <p>
            Kelajakda men IT bilimlarimni moliya sohasi bilan birlashtirib, fintech yechimlar,
            bank tizimlari uchun qulay interfeyslar va innovatsion platformalar yaratmoqchiman 🚀
          </p>

        </div>

        <div className="mt-10 flex justify-center">
          <span className="px-5 py-2 rounded-full bg-cyan-500/10 border border-cyan-400 text-cyan-300 text-sm">
            Frontend Developer • Future FinTech Engineer
          </span>
        </div>

      </div>
    </div>
  );
}

export default AboutMe;