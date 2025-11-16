import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

function EmptyState() {
    return (
        <div className="p-5 py-32 border-2 border-dotted border-gray-300 rounded-lg flex items-center flex-col mt-10 bg-white shadow-md mx-auto" style={{ width: '65%' }}>
            <h2 className="text-xl font-semibold text-gray-700 mb-4 text-center">
                You don&apos;t have any videos yet. Create a new short video
            </h2>
            <Link href={"dashboard/create-new"}>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md">
                    Create new short video
                </Button>
            </Link>
        </div>
    );
}

export default EmptyState;
