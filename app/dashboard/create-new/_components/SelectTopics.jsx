"use client";
import React from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

// app/dashboard/create-new/_components/SelectTopics.jsx

const topics = [
   "Technology",
   "Health & Wellness",
   "Education",
   "Entertainment",
   "Travel",
   "Food & Cooking",
   "Sports",
   "Business",
   "Science",
   "Art & Design",
   "Custom",
];

export default function SelectTopics({ value = "", customValue = "", onValueChange, onCustomChange }) {
   const handleTopicChange = (value) => {
      onValueChange?.(value);
      if (value !== "Custom") {
         onCustomChange?.("");
      }
   };

   const handleCustomTopicChange = (event) => {
      onCustomChange?.(event.target.value);
   };

   const isCustom = value === "Custom";

   return (
      <div className="p-0">
         <div className="bg-white rounded-lg border border-gray-100 p-4">
            <h3 className="text-lg font-semibold text-purple-700">Content</h3>
            <p className="text-sm text-gray-500">Choose the topic for your short video</p>
            <div className="mt-3">
               <Select value={value} onValueChange={handleTopicChange}>
                  <SelectTrigger className="w-full h-12 rounded-md border border-gray-200 bg-white">
                     <SelectValue placeholder="Content Type" />
                  </SelectTrigger>
                  <SelectContent>
                     {topics.map((topic) => (
                        <SelectItem key={topic} value={topic}>
                           {topic}
                        </SelectItem>
                     ))}
                  </SelectContent>
               </Select>
            </div>
            {isCustom && (
               <div className="mt-4">
                  <Textarea
                     value={customValue}
                     onChange={handleCustomTopicChange}
                     placeholder="Craft your unique topic here"
                     className="w-full p-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                  />
               </div>
            )}
         </div>
      </div>
   );
}
