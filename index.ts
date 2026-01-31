export default function getRandomNumber():void{
    const randomNum:number = Math.floor((Math.random()*1000)+1);
    console.log(randomNum);
    return;
}

getRandomNumber();