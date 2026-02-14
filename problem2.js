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












/* Zapshift কোম্পানি তাদের প্রোডাক্ট ডেলিভারি করার সময় OTP পাঠায়। কিন্তু কিছু লোক Fraud OTP ব্যবহার করে প্রোডাক্ট রিসিভ করে ফেলে। তাই তোমার কাজ হলো একটি ফাংশন বানানো, যা OTP সঠিক কিনা চেক করবে। */
