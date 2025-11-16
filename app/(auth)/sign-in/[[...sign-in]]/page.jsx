import { SignIn } from "@clerk/nextjs";
import Image from "next/image";

export default function Page() {
   return (
      <div className="grid grid-cols-1 md:grid-cols-2 items-center min-h-screen bg-gray-50">
         <div className="relative w-full h-[60vh] md:h-screen">
            {/* Cover the entire left column; on mobile the image is smaller (60vh), on desktop it's full height */}
            <Image src="/login.jpg" alt="login image" fill className="object-cover" priority sizes="50vw" />
         </div>
         <div className="flex justify-center items-center p-8">
            <div className="w-full max-w-md">
               <SignIn />
            </div>
         </div>
      </div>
   );
}
