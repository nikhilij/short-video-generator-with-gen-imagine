"use client";
import { Users } from "@/config/schema";
import { useUser } from "@clerk/nextjs";
import React, { useEffect } from "react";
import { db } from "@/config/db";
import { eq } from "drizzle-orm";

function Provider({ children }) {
   const { user } = useUser();

   // Note: we intentionally define isNewUser inside the effect below to satisfy
   // the eslint rule requiring stable dependencies for useEffect.
   useEffect(() => {
      if (!user) return;

      const isNewUser = async () => {
         try {
            if (!user?.primaryEmailAddress?.emailAddress) {
               console.warn("isNewUser: no primary email address available for user");
               return;
            }

            const email = user.primaryEmailAddress.emailAddress;
            const result = await db.select().from(Users).where(eq(Users.email, email));
            console.log("isNewUser - query result:", result);

            if (!result[0]) {
               console.log("isNewUser - creating new user record for:", email);
               await db.insert(Users).values({
                  name: user?.fullName || "No Name",
                  email,
                  imageUrl: user?.imageUrl || "",
               });
            }
         } catch (error) {
            console.error("isNewUser - db error:", error);
         }
      };

      isNewUser();
   }, [user]);

   return <div>{children}</div>;
}

export default Provider;
