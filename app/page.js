import Image from "next/image";
import localFont from "next/font/local";
import Link from "next/link";

const poppins = localFont({
  src: "./Poppins-ExtraBold.ttf",
  variable: "--font-poppins",
  weight: "100 900"
});


export default function Home() {
  return (
    <main className="bg-cyan-100">
      <section className="grid grid-cols-2 h-[50vh]">
        <div className="flex flex-col gap-4 items-center justify-center">
          <p className={`text-3xl font-bold ${poppins.className}`}>
            The best URL shortner in the Market
          </p>
          <p className="px-20 text-center">
            We are the most straightforward URL shortner in the world. Most of the url shorteners track you to give your details for login.we understand your needs and hence we have created this URL shortener.
          </p>
          <div className='flex gap-3 justify-start'>
            <Link href="/shorten"><button className='bg-cyan-800 rounded-lg shadow-lg p-3 py-1 font-bold text-white'>Try Now</button></Link>
            <Link href="/github"><button className='bg-cyan-800 rounded-lg shadow-lg p-3 py-1 font-bold text-white'>GitHub</button></Link>
            <Link href="/about">
              <button className="bg-cyan-800 rounded-lg shadow-lg p-3 py-1 font-bold text-white">
                About
              </button>
            </Link>

          </div>
        </div>
        <div className="flex justify-start relative">
          <Image className="mix-blend-darken" alt="an image of a vector" src={"/Vector.jpeg"} fill={true} />
        </div>
      </section>

      <section className="bg-white py-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          Why choose Bitlinks?
        </h2>

        <div className="grid md:grid-cols-4 gap-8 px-10">
          <div className="p-6 rounded-xl shadow-md text-center hover:shadow-xl transition">
            <h3 className="font-semibold text-lg mb-2">⚡ Fast</h3>
            <p className="text-gray-600 text-sm">
              Generate short links instantly with high reliability.
            </p>
          </div>

          <div className="p-6 rounded-xl shadow-md text-center hover:shadow-xl transition">
            <h3 className="font-semibold text-lg mb-2">🔒 Secure</h3>
            <p className="text-gray-600 text-sm">
              No login required. Your links stay private.
            </p>
          </div>

          <div className="p-6 rounded-xl shadow-md text-center hover:shadow-xl transition">
            <h3 className="font-semibold text-lg mb-2">📊 Analytics</h3>
            <p className="text-gray-600 text-sm">
              Track link clicks and performance easily.
            </p>
          </div>

          <div className="p-6 rounded-xl shadow-md text-center hover:shadow-xl transition">
            <h3 className="font-semibold text-lg mb-2">🌍 Custom URLs</h3>
            <p className="text-gray-600 text-sm">
              Create readable and shareable short links.
            </p>
          </div>
        </div>
      </section>



    </main>
  );
}