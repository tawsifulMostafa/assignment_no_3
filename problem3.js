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
const bcsScore = finalScore({"right":67,"wrong":23,"skip":10})
console.log(bcsScore);





















/* BCS পরীক্ষার OMR sheet ডিজিটালভাবে চেক করা হয়। এটা right, wrong, missed সব কটি গণনা করতে পারে, কিন্তু ফাইনাল স্কোর বের করতে পারে না। তোমার কাজ হলো একটি ফাংশন বানানো যা Object নেবে এবং ফাইনাল স্কোর ক্যালকুলেট করবে।
 */