"use client"
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { clipTweet } from "./actions/clip";

export default function Home() {
  const [tweetUrl,setTweetUrl] = useState("");
  const [start,setStart] = useState("");
  const [end, setEnd] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [timeerror,setTimeError] = useState("");
const isFormValid = ():boolean=>{
  if(!tweetUrl.trim()){
    return false;
  }
  if(!tweetUrl.includes("twitter.com") && !tweetUrl.includes("x.com")){
    return false;
  }
  if(start.trim() && !validateTimeFormat(start)){
    return false;
  }
  if(end.trim() && !validateTimeFormat(end)){
    return false;
  }
  return true;
}
const handleClip = async()=>{
  setError("");
  setTimeError("");
  if(!isFormValid()){
    setError("Please enter valid inputs");
    return;
  }
  setLoading(true);
  try{
    const response = await clipTweet(tweetUrl,start,end);
    window.location.href = response.downloadUrl;
    setTweetUrl("");
      setStart("");
      setEnd("");

  }
  catch(err:any){
    setError(err.message || "Something went wrong. Please try again.");
  }
  finally{
    setLoading(false);
  }

};
const validateTimeFormat = (time : string) : boolean =>{
  if(!time.trim()){return true;}
  const timeRegex =  /^([0-1]?[0-9]|2[0-3]):([0-5]?[0-9]):([0-5]?[0-9])$/;
  return timeRegex.test(time);
}
  const handleTimeChange = (
    value: string,
    setter :(v:string)=>void,
    label:string
  ) => {
    setter(value);
    if(value.trim() && !validateTimeFormat(value)){
      setTimeError(`${label} must be in HH:MM:SS format`);
    }
    else{
      setTimeError("");
    }
  };

  return (
    <div className = "min-h-screen w-full bg-gradient-to-br from-black via-slate-900 to-black px-6 py-12">
     {/*my top header*/}

     <div className="flex justify-center items-center gap-2 mb-14">
        <Image src={"/favicon.png"} alt={"Xtract logo"} width = {52} height = {52} />
        <h1 className="text-[42px] md:text-[48px] font-extrabold text-white">XtractClip</h1>
      </div>

      {/*main layout hain apna*/}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/*how it works portion*/}
        <div className = "space-y-8">
          <h2 className="text-3xl font-bold text-white">
            How it works
          </h2>
          <div className="space-y-6 text-slate-300">
            <div className="flex gap-4">
              <div className="text-blue-500 text-xl">①</div>
              <div>
                <h3 className="font-semibold text-white">
                  Paste the X link
                </h3>
                <p className="text-slate-400 text-sm">
                  Copy the tweet URL containing the video and paste it here.
                </p>
              </div>
            </div>
             <div className="flex gap-4">
              <div className="text-blue-500 text-xl">②</div>
              <div>
                <h3 className="font-semibold text-white">
                  Select time range
                </h3>
                <p className="text-slate-400 text-sm">
                  Choose the exact start and end time for your clip.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-blue-500 text-xl">③</div>
              <div>
                <h3 className="font-semibold text-white">
                  Download instantly
                </h3>
                <p className="text-slate-400 text-sm">
                  Your clip is processed and ready in seconds.
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* ruightside input box */}
        <div  className="bg-slate-800/50 backdrop-blur p-10 rounded-2xl border border-slate-700">
        <p className="text-center text-slate-400 mb-6 text-lg">
          Extract & clip videos from X / Twitter
        </p>
        <input 
        value = {tweetUrl}
        onChange={(e)=> setTweetUrl(e.target.value)}
        placeholder="Paste X / Twitter URL here" 
        className="w-full p-5 text-lg mb-6 rounded-xl bg-slate-900 text-white outline-none focus:ring-2 focus:ring-blue-500"
        />
        <div className="grid grid-cols-2 gap-6 mb-8">
          <input 
          value={start}
          onChange={(e)=> handleTimeChange(e.target.value,setStart,"Start")}
          placeholder="Start (00:00:05)" 
          className="p-5 text-lg rounded-xl bg-slate-900 text-white outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input 
          value={end}
          onChange={(e) => handleTimeChange(e.target.value, setEnd, "End")}
          placeholder="End (00:00:15)" 
          className="p-5 text-lg rounded-xl bg-slate-900 text-white outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button
        className="w-full py-5 text-lg rounded-xl bg-blue-600 hover:bg-blue-500 transition font-semibold text-white disabled:opacity-60"
       onClick={handleClip}
       disabled = {loading}>
        {loading?"Processing":"Download Clip"}
        </button>
        {timeerror && (
          <p className="text-yellow-400 mt-4 text-center">{timeerror}</p>
        )}
        {error && (
          <p className="text-red-400 mt-4 text-center">{error}</p>
        )}
        </div>
      </div>
      {/*footer*/}
      <p className="mt-16 text-center text-slate-500 text-sm" >
        Not affiliated with X · Built by{" "}
        <Link href="https://x.com/AyushGhonge19"
          className="underline hover:text-white">
            Ayush Ghonge
        </Link>
      </p>
      <footer>
        <p className="mt-6 text-center text-xs text-slate-500">Media belongs to respective owners.
  For personal and educational use only.</p>
      </footer>
    </div>
  );
}
