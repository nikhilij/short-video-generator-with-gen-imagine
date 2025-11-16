// app/dashboard/page.jsx
"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import EmptyState from "../dashboard/_components/EmptyState";
import Link from "next/link";
export default function DashboardPage() {
   const [videoList, setVideoList] = useState([]);
   return (
      <div>
         <div className=" flex justify-between items-center">
            <h2 className="font-bold text-2xl text-purple-700">Dashboard</h2>
            <Link href={"dashboard/create-new"}>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md">
                    Create new short video
                </Button>
            </Link>
         </div>
         {/* Empty State */}

         {videoList?.length == 0 && (
            <div>
               <EmptyState />
            </div>
         )}
      </div>
   );
}
