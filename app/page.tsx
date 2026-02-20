import React from "react";
import pageData from "../pages/testpage.json"
import { renderComponents } from "@/ui/mapper";


export default function Home() {
 const { components = [] }  = pageData.items[0].fields || {};
 const includes  = pageData.includes || {};
   const dynamicComponents = renderComponents(components,includes);

    return (
        
            <main className="w-full">
                {dynamicComponents}
            </main>
        
    );
}
