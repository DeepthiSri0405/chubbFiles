const TOKEN="212c3ddf7ae2bc"
const weatherToken='54d1cdf168c5d7566ce06b5b3f9aa7fa'
async function getLocation(){
    try{
        const response=await fetch(`https://ipinfo.io/json?token=${TOKEN}`)
        if(!response.ok){
            throw new Error('unable to fetch location')
        }
        const data=await response.json()
        console.log("\n User location Details");
        console.log("IP Address: ",data.ip);
        console.log("City: ",data.city);
        console.log("COuntry: ",data.country);
    }catch(error){
        console.log("Error",error.message);
        
    }
}
getLocation()