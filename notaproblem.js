//Problem-01: New Price for Eid Sale
function newPrice(currentPrice, discount) {
    if (typeof currentPrice !== 'number' || typeof discount !== 'number' || discount > 100 || discount < 0) {
        return "Invalid"
    }
    const discountPrice = currentPrice * (discount / 100)
    const finalPrice = currentPrice - discountPrice;
    return finalPrice.toFixed(3);
}

//Problem-02: OTP Validation for Zapshift
function validOtp(otp) {


    if (typeof otp !== 'string') {
        return 'Invalid';
    }
    else if (otp.length === 8 && otp.startsWith('ph-')) {
        return true;
    }
    else {
        return false;
    }
}

//Problem-03: BCS Final Score Calculator
function finalScore(omr) {
    if ((omr.right + omr.wrong + omr.skip) > 100 || isNaN(omr.right) || isNaN(omr.wrong) || isNaN(omr.skip)) {
        return "Invalid"
    }
    const bcsMarksPerQuestion = {
        'right': +1,
        'wrong': -.5,
        'skip': 0,
    }
    const totalMarks = (omr.right * bcsMarksPerQuestion.right) + (omr.wrong * bcsMarksPerQuestion.wrong) + (omr.skip * bcsMarksPerQuestion.skip)
    return Math.round(totalMarks);


}

//Problem-04: Upcoming Gono Vote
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



function analyzeText(str) {
    if (typeof str !== "string" || str.trim() === "") {
        return "Invalid";
    }

    let token = 0;
    let longwords = "";

    let slices = str.split(" ");
    for (let slice of slices) {
        token += slice.length;
        if (slice.length > longwords.length) {
            longwords = slice;
        }
    }

    return { longwords, token };
}

