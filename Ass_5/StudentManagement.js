const students = [
    {
        id:1,
        name:"RAhul PAtil",
        email:"rahul@gmail.com",
        course:"mern stack",
        marks:85,
        isActive:true,
    },
    {
        id:2,
        name:"priya sharma",
        eamil:"priya@gmail.com",
        course:"java",
        marks:92,
        city:"mumbai",
        isActivr:true,
    },
    {
        id:3,
        name:"amit deshmukh",
        email:"amit@gmail.com",
        course:"python",
        marks:68,
        city:"pune",
        isActive:true,
    },
    {
        id:4,
        name:"sneha joshi",
        email:"sneha@gmail.com",
        course:"mern stack",
        marks:75,
        city:"nashik",
        isAcrive:true,
    },
    {
        id:5,
        name:"rohan shinde",
        email:"rohan@gmail.com",
        course:"java",
        marks:55,
        city:"mumbai",
        isActive:true,
    },
    {
        id:6,
        name:"neha pawar",
        email:"neha@gmail.com",
        course:"pyhton",
        marks:88,
        city:"pune",
        isActive:true,
    },
];


//1. Display all student records.
console.log(students)

//2. Display only the name, email and course of each student using the map() method.
const studentDetails = students.map((student)=>{
    return{
        name:student.name,
        email:student.email,
        course:student.course
    };
});
console.log(studentDetails);

//3. Display all students enrolled in the MERN Stack course using the filter() method
const mernStack = students.filter((student)=>{
    return student.course==="mern stack";
});
console.log(mernStack);

//4.Display students who scored more than 75 marks
const highScores = students.filter((students)=>{
    return students.marks>75;
});
console.log(highScores);

//5.Find student whose ID is 3 using find()
const studentById = students.find((student)=>{
    return student.id===3;
});
console.log(studentById)

//6.Sort students by marks in descending order
const sortedStudents=students.sort((a,b)=>{
    return b.marks - a.marks;
})
console.log(sortedStudents);

//7.Display student names in uppercase using map()
const uppercaseNames = students.map((student)=>{
    return student.name.toUpperCase();
});
console.log(uppercaseNames);
