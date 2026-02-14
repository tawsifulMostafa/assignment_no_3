function analyzeText(str) {
    
    let tokens = 0;
    let longWords = "";


let slices = str.split(" ")
   for(let slice of slices){
           tokens += slice.length
           if(slice.length > longWords.length){
                longWords = slice
           }
   }
       return [longWords , tokens];
    }
   
     
   
   


const finalAns = analyzeText("hi i'm Tawsiful Mostafa Moniri")
console.log(finalAns)















/* জিহাদ একটি AI কোম্পানিতে কাজ করে।
অনেক সময় ইউজাররা অনেক বড় লেখা(text) ইনপুট দেয়। এত বড় লেখা নিয়ে কাজ করতে AI-এর বেশি সময় লাগে।

তাই জিহাদ এমন একটি ফাংশন বানাতে চায়, যা বড় টেক্সটকে একটু ছোট করে বিশ্লেষণ করতে সাহায্য করবে। */


/* তোমাকে একটি ফাংশন লিখতে হবে, যা—
1️⃣ ইনপুট হিসেবে একটি text (string) নেবে
2️⃣ ওই text থেকে সবচেয়ে বড় (দীর্ঘ) শব্দটি খুঁজে বের করবে
3️⃣ পুরো text-এ মোট কতটি অক্ষর আছে তা গণনা করবে
➡️ স্পেস (space) গণনায় ধরা হবে না */