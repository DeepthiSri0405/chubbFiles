// export async function getCurrentLocation(){
//     const token=process.env.IPINFO_TOKEN;
//     if(!token){
//         throw new Error("API Token is missing");
//     }
//     const url=`https://ipinfo.io/json?token=${token}`;
//     const response=await fetch(url);
//     if(!response.ok){
//         throw new Error("API request failed")
//     }
//     const data=await response.json();
//     if(data.error||!data.city){
//         throw new Error("Location details not available");
//     }
//     return data;
// }



export async function getCurrentLocation(){
    const token=process.env.IPINFO_TOKEN;
    const url=`https://ipinfo.io/json?token=${token}`;
    const response=await fetch(url);
       if(!response.ok){
        throw new Error("API request failed")
    }
    const data=await response.json();
    if(data.error){
        throw new Error("unable to detect location")
    }

    const countryName=data.country?new Intl.DisplayNames(["en"],{type:"region"}).of(data.country):"Not available";
    return{
         city: data.city || "Not available",
        region: data.region || "Not available",
        country: countryName || "Not available",
        postal: data.postal || "Not available",
        coordinates: data.loc || "Not available",
        timezone: data.timezone || "Not available"
    }
}

const cityCache=new Map();
export async function searchCity(city){
    if(cityCache.has(city.toLowerCase())){
        return cityCache.get(city.toLowerCase())
    }
    const url = "https://nominatim.openstreetmap.org/search?" +
        new URLSearchParams({
            q: city,
            format: "jsonv2",
            addressdetails: "1",
            limit: "1"
        });
         const response = await fetch(url, {
        headers: {
            "User-Agent": "SmartLocationFinder/1.0"
        }
    });

    if(!response.ok){
        throw new Error("Geocoding API falied")
    }
    const data=await response.json()
    if(data.length===0){
        throw new Error("city not found")
    }
    const place=data[0]
    const address=place.address;
     let timezone = "Not available";
        try {

        const timeUrl =
            `https://www.timeapi.io/api/Time/current/coordinate?latitude=${place.lat}&longitude=${place.lon}`;

        const timeResponse = await fetch(timeUrl);

        if (timeResponse.ok) {

            const timeData = await timeResponse.json();

            timezone = timeData.timeZone || "Not available";

        }

    } catch (error) {

        console.log("Timezone information unavailable");

    }

}