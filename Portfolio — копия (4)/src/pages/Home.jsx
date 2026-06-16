import React from 'react';
import photo3 from "../assets/photo3.jpg";

function Home() {
    return (
        <div className="w-full min-h-screen bg-black font-sans ">

            <div className="flex h-screen relative overflow-hidden">

                <div
                    className="flex-[1.2] bg-[#dbdbdb] p-16 flex flex-col justify-center relative z-2"
                    style={{ clipPath: 'polygon(0 0, 100% 0, 85% 100%, 0% 100%)' }}
                >

                    <div className="absolute top-6 left-16 font-bold text-xl tracking-tighter">

                    </div>

                    <div className="space-y-2 mt-8">
                        <h3 className="text-2xl font-light text-gray-800">Salom! Bu mening shaxsiy saytim. Mening ismim:</h3>
                        <h1 className="text-6xl font-bold text-black tracking-tight">Ibragimov Shohruxbek</h1>
                        <p className="text-gray-500 text-lg font-medium">Siz bu sayt orqali men haqimda ma'lumotga ega bo'lishingiz mumkin </p>

                    </div>
                </div>

                <div className="flex-[0.8] bg-black flex items-end justify-center">
                    <img
                        src={photo3}
                        alt="Profile"
                        className="h-[93%]  mr-[400px]"
                    />
                </div>
            </div>

        </div>
    );
}

export default Home;