 function gonoVote(array) {

    let gonoHaVote = 0;
    let gonoNaVote = 0;
    if(!Array.isArray(array)){
        return "Invalid"
    }
    for (let i = 0; i < array.length; i++) {
        if (array[i] === 'ha') {
            gonoHaVote = gonoHaVote + 1;

        }
      else if( array[i]=== 'na'){
        gonoNaVote= gonoNaVote + 1;
      }
      else{
        return "Invalid"
      }
    }
   if( gonoHaVote > gonoNaVote){
    return true;
   }
  
   
   else if(gonoHaVote < gonoNaVote){
    return false;
   }
   else{
    return 'equal';
   }
}


const finalWinners = gonoVote(['ha', 'na', 'maybe', 'na', 'ha', 'ha']);
console.log(finalWinners);











/*  আসন্ন গণভোটের ফলাফল বিশ্লেষণের জন্য তোমাকে একটি দায়িত্ব দেওয়া হয়েছে। ভোটের ডাটাগুলো একটি Array-তে জমা করা হয়েছে যেখানে ভোটারদের মতামত "ha" অথবা "na" হিসেবে আছে। তোমার কাজ হলো একটি ফাংশন তৈরি করা যা ভোট গণনা করবে এবং দেখবে "ha" ভোট সংখ্যাগরিষ্ঠ (Majority) কি না */