// ================================
//        OSON MASALALAR (7 ta)
// ================================

// 1-masala
//  function addToEnd(nuber = 4 ) {
//     const arr = [1, 2, 3];
//     arr.push(nuber)

//     console.log(arr);
//  }
//  addToEnd(645)

// 2-masala

// function removeLast( name = "Vali") {
//   const arr = ["Abdulloh", "Muhammadbilol",  "Muhammaddiyor",  name]
//   console.log(arr);
//   arr.pop();

//   console.log(arr);
// }
// removeLast("Abdulloh")


// // 3-masala

// function addToStart(name, open1, open2) {
//   console.log(name);
//   name.unshift(open1,open2)
//   console.log(name);
  
// }
// const arr = ["Abdulloh", "Muhammadbilol", "Muhammaddiyor"]
// addToStart(arr, "Abdulaziz", "Muhuammadsiddiq")

// // 4-masala

// function removeFirst(arr) {
//   console.log(arr);
//   arr.shift();
//   console.log(arr);
// }
// const arr = ["1", "2", "3", "4", "5"]
// removeFirst(arr)

// // 5-masala

// function cleanString(str) {
//   console.log(str);
//   console.log(str.trim());
  
// }
// cleanString("            Men najot ta'limda o'qiyman       ")

// // 6-masala
// function shout(str) {
//   console.log(str);
//   console.log(str.toUpperCase());
// }
// shout("men 9-sinf o'quvchisiman")

// // 7-masala

// function hasValue(arr) {
//   console.log(arr);
//   console.log(arr.includes("a"));
// }
// hasValue("Assalomu alaykum")

// // ================================
// //     O‘RTACHA DARAJADAGI MASALALAR (7 ta)
// // ================================

// // 8-masala
// function startWith(str ) {
//     console.log(str);
//     console.log(str.includes("s" ,0 ));
// }
// startWith("salom")


// // 9-masala
// function containsApple(arr) {
//     console.log(arr);
//     console.log(arr.includes("apple") );
// }
// const arrray = ["nok" , "banan" , "apple"]
// containsApple(arrray)


// // 10-masala
// function getKeys(objToArrey) {
//     console.log(Object.keys(objToArrey));
//     console.log(Object.values(objToArrey));
// }
//  const obj ={
//             name1:"Abdulloh",
//             name2:"Muhammadbilol",
//             name3:"Muhammaddiyor",
//             age1: 15,
//             age2: 15,
//             age3: 15,
//     }
// getKeys(obj)

// // 11-masala
// function getValues(objToArrey) {
//      console.log(Object.keys(objToArrey));
//    console.log(Object.values(objToArrey));
// }
// const obj = {
//     car: "Mers",
//     car2:"Nissan" ,
//     country : "Geermaniya " ,
//     country2 : "yaponiya" ,
// }

// getValues(obj)

// // 12-masala
// function removeSpaces(str) {
//     console.log(str);
//     console.log(str.replaceAll(" " , ""));
// }
// removeSpaces("Assalomu alaykum mening ismim Abdulloh")
// 13-masala
// function reverseArray(arr) {    
//     console.log(arr);
//     console.log(arr.reverse());
// }
// const list = [1, 2 , 3, 4, 5 ]
// reverseArray(list)

// // 14-masala
// function objectToEntries(objToArrey) {
//     console.log(objToArrey);
//     console.log(Object.entries(objToArrey));
// }
// const obj = {
//     name:"Abdulloh",
//     age:15,
//     schoolNumber:23
// } 
// objectToEntries(obj)

// // ================================
// //         QIYIN MASALALAR (7 ta)
// // ================================

// // 15-masala
// function hasAdmin (find){
//     console.log(find);
//    
//     console.log(find.hasOwnProperty("admin"));
//   
// }
// const  findAdmin  = {
//     name:"Abdulloh",
//     admin:"Saidahmad",
//     age : "15"
// }
//
// hasAdmin(findAdmin)

// // 16-masala
// function lastThree(str) {
//     console.log(str);
//     console.log(str.slice(-3));
// }
// lastThree("Abdulloh")

// // 17-masala
// function increaseAge(obj) {
//     console.log(obj);
//     if ("age" in obj){
//         let numberObj = obj.age + 1 
//         Object.entries(numberObj)
//         console.log(numberObj);   
//     }
// }
//
// const send = {
//     age:99,
// }
// increaseAge(send)

// // 18-masala
// function addomma(vergul) {
//     console.log(vergul);
//     let  comma = vergul.trim() 
//         console.log(comma.replaceAll(" " , ","));   
// }
// addomma("hello world my name is Abdulloh")

// // 19-masala
// function lastBananaIndex(arr) {
//     console.log(arr.lastIndexOf("Banana")); 
// }
//     let ban = ["Banana" , "Banana", "Banana" , "Banana" ] 
//
// lastBananaIndex(ban);

// // 20-masala
// function sliceMiddle(arr) {
//     let arrr = arr.slice(2 , 5)
//     console.log(arrr);
// }
// let kesmoq = ["Assalomu Alaykum" , "Mening ismim Abdulloh" , 
//     "salom" , "Kes" , "Go" , "Hello" , "World"]
// sliceMiddle(kesmoq)
// // 21-masala
// function replaceAll(shortStr) {
//     console.log(shortStr.replaceAll("javascript" , "JS"));
// }
// replaceAll("Assalomu alaykum men javascriptni organayabman, va bu yol qiyin deb oylagandim  ")
