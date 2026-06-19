let student= {
    name : "dileep dhakad",
    age : 20,
    isPass : true,
    rakesh : function(){
        return "bark";
    }
};
student["city"] = "indore"; // trick 1 to add new key and value in object 
student.grade = "A"; //trick 2 to add new key and value in object 
console.log(student);
console.log(student.rakesh());

// console.log(student.age);
// console.log(student.name);

// console.log(student["name"]);

