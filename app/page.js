import Image from "next/image";
import { IoPersonSharp, IoSearch } from "react-icons/io5";
import Link from "next/link"

export default function Home() {
  return (
    <main className="bg-gray-800">
      <div className="flex items-center justify-between px-4 py-3 bg-white shadow-md">
        <div className="text-emerald-600 text-[34px] font-extrabold font-serif">
          SmartSave
        </div>

        <div className="flex items-center gap-2">
          <Link href="/signin" className="bg-emerald-600 px-3 py-1 text-[11px] text-white font-bold rounded-lg hover:bg-gray-300 hover:text-emerald-600 transition-all">
            Sign In
          </Link>
          <Link href="/signup" className="bg-emerald-600 px-3 py-1 text-[11px] text-white font-bold rounded-lg hover:bg-gray-300 hover:text-emerald-600 transition-all">
            Create free account
          </Link>
        </div>
      </div>


      <div className="bg-[url('/happy-client.webp')] bg-no-repeat bg-right h-screen flex items-center">
        <div className="px-10 md:px-20 lg:px-28">
          <h1 className="text-6xl text-white font-semibold leading-tight mb-5">
            Save Smart,<br /> Achieve More
          </h1>
          <p className="text-white text-2xl md:text-base">
            SmartSave helps you plan, automate, grow your <br />savings and achieve financial goals with ease.<br />
            Whether it's for a trip, tuition, or even investment, we've got you covered.
          </p>
          <div className="flex gap-4 mt-5">
            <Image
            src="/appstoreimage.png"
            alt="appstoreimage"
            width={120}
            height={40}
            />
            <Image
            src="/googleplayimage.png"
            alt="googleimage"
            width={120}
            height={40}
            />

          </div>
          <button className="mt-7 w-[130px] h-[45px] bg-white border border-emerald-600 text-emerald-800 rounded-3xl font-semibold hover:bg-emerald-600 hover:text-white transition-all">
            Learn More
          </button>
        </div>
      </div>

    
      <div className="bg-white h-[500px] flex items-center justify-between px-10 md:px-20 lg:px-32">
        <div className="max-w-md">
          <h1 className="text-4xl font-bold text-emerald-600 mb-4">
            Automate Your Savings
          </h1>
          <p className="text-gray-700 text-sm md:text-base mb-5">
            Set saving targets, schedule deposits, and watch your progress grow, all from one intuitive dashboard.
          </p>
          <button className="w-[130px] h-[45px] bg-emerald-600 text-white rounded-3xl font-semibold hover:bg-emerald-600 transition-all">
            Get Started
          </button>
        </div>
        <div className=" flex items-center justify-center relative h-[420px] w-[650px] bg-emerald-500 rounded-tr-4xl rounded-bl-4xl">
          <div className="overflow-hidden h-[400px] w-[500px] rounded-2xl bg-gray-800 shadow-lg">
            <Image
            src="/slider5.png"
            alt="smartsaveoptions"
            width={500}
            height={400}
            />

            <div className="absolute top-6 left-10">
              <Image
              src="/Save tiptab1.png"
              alt="Save tiptab1.png"
              width={180}
              height={70}
              />
            </div>
            <div className="absolute top-25 left-1">
              <Image
              src="/Save tiptab2.png"
              alt="Save tiptab2.png"
              width={160}
              height={50}
              />
            </div>
            <div className="absolute top-20 right-1">
              <Image
              src="/Save tiptab3.png"
              alt="Save tiptab3.png"
              width={160}
              height={50}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex bg-emerald-600 justify-center items-center">
        <div className="h-[450px] flex flex-col justify-center px-10 md:px-20 lg:px-32 text-white">
          <h1 className="text-4xl font-bold mb-5">Grow with Purpose</h1>
          <p className="text-xl mb-7">
            SmartSave empowers your financial discipline. Build lasting habits,<br/>
            earn interests, and make your money work for you.
          </p>
          <button className="w-[130px] h-[45px] bg-white text-emerald-600 rounded-3xl font-semibold hover:bg-gray-100 transition-all">
            Join Now
          </button>
        </div>

        <div>
          <Image
              src="/man-pointing easier on app.png"
              alt="easier on app.png"
              width={400}
              height={500}
              />
        </div>
      </div>
    </main>
  );
}