import "dotenv/config";
import { askQuestion } from "./menu";
import { getCurrentLocation } from "./locationService";
async function main(){
    try{
        while(true){
            console.log("\n==============================");
            console.log("     SMART LOCATION FINDER");
            console.log("\n==============================");
            console.log("1. Detect My Current Location");
            console.log("2. Enter City Manually");
            console.log("3. View Search History");
            console.log("4. Exit");
            const choice=await askQuestion("\n Enter your choice");
            if(choice==='1'){
                try{
                    console.log("\n Detecting your location");
                    const data=await getCurrentLocation();
                    const coordinates=data.loc || "Not available"
                }
            }
        }
    }
}