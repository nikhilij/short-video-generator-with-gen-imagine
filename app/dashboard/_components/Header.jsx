// app/dashboard/_components/Header.jsx
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { UserButton } from "@clerk/nextjs";

export default function Header() {
  return (
    <div className="flex items-center justify-between p-3 border-b border-gray-200">
      {/* Left – logo + title */}
      <div className="flex items-center gap-3">
        <Image src="/logo.svg" alt="Logo" width={32} height={32} />
        <h2 className="text-xl font-bold text-purple-700">Ai Short Vid</h2>
      </div>

      {/* Right – Dashboard button + user avatar */}
      <div className="flex items-center gap-3">
        <Button className="bg-purple-600 hover:bg-purple-700 text-white">
          Dashboard
        </Button>
        <UserButton
          appearance={{
            elements: {
              userButtonAvatarBox: { width: "40px", height: "40px" },
            },
          }}
        />
      </div>
    </div>
  );
}