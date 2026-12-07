function LeapYearCheck(year)
{
    if (year % 4 === 0 || year % 400 === 0  && year % 100 !== 0)
        {
            console.log(year + " is a leap year");
        } 
    else
    {
        console.log(year + " is not a leap year");
    }

}
 LeapYearCheck(2026);

 // task 2 

 function GradeCalculator(score)
 {
    if (score < 0 || score > 100)
    {
        console.log("Invalid score");
    }
    else if(score >= 90 && score <= 100)
    {
        console.log("Grade: A");
    }
    else if(score >= 80 && score < 90)
    {
        console.log("Grade: B");
    }
    else
    {
        console.log("Grade you got is : C");
    }
 }

 GradeCalculator(190);