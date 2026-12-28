const history=[];
export function addSearch(city){
    history.push(city);
}

export function showHistory(){
    console.log("\n=============SEARCH HISTORY============");
    if(history.length===0){
        console.log("No search history ");
        return;
    }

    history.forEach((city,index)=>{
        console.log(`${index+1}.${city}`);
    });
    console.log("Total Searches: ",history.length);
}