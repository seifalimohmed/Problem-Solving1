1//
// let x = "123"
// console.log(Number(x)+7);
///////////////////////
2//
// let x = 0
// if (x==0) {
//     console.log('invalid');
    
// }else{
//     console.log(x);
    
// }
////////////////////////
3//
// for (let i = 0; i < 11; i++) {
//     if (i%2==0) {
//         continue
//     }else{
//         console.log([i],{i});
        
//     }
    
// }
///////////////////////////////
4//
// let x = [1,2,3,4,5,6]
// const filter = x.filter(function (arr) {
//     return arr%2 == 0
    
// })
// console.log(filter);
////////////////////////////
5//
// let x = [1,2,3,4,5,6]
// let y = [7,8,9,10]
// console.log([x + "," + y]);
//////////////////////////////////
6//
// let day = function (d) {
//     return d
// }
// switch (day(4)) {
//     case 1:
//         console.log('sunday');
//         break;
//         case 2:
//             console.log('monday');
//             break;
//             case 3 :
//                 console.log('tuesday');
//                 break;
//                 case 4 :
//                     console.log('wensday');
//                     break;
                    
                

//     default:
//         break;
// }
/////////////////
7//
// let x = ["a","ab","abc"]
// let length = x.map(function(i){
// return i.length

 
// })
// console.log(length);
///////////////////////////
8//
// let check = function (x) {  
//     if (x%3==0 && x%5==0) {
//      return "Divisible by both";
        
//     }else{
//         return "not Divisible by both"
//     }
// }
// console.log(check(15));
//////////////////////////////////
9//
// function square(x) {
//     return x**2
// }
// console.log(square(5));
///////////////////////////////////
10//
// let user = {
//     name:"seif",
//     age:25
// }
// function person({name,age}) {
//     return `${name} is ${age}`
    
// }
// console.log(person(user));
///////////////////////////////////
11//
// function sum(...nums) {
//     let total = 0;
//     for (let i = 0; i < nums.length; i++) {
//        total = total + nums[i]
        
//     }
//     return total
// }
// console.log(sum(1,2,3,4,5));
12//
////////////////////////////////////////////////
// function success(age) {
//     try {
//         setTimeout(() => {
//         return new Promise((resolve,reject)=>{
//         if(age>20){
//             console.log('success');
            
//         }else{
//             console.log('failed');
            
//         }
//     })
//     }, 3000);
//     } catch (error) {
//         console.log(error);
        
//     }
    
// }
// success(30)
//////////////////////////////////
13//
// let arr = [1,3,5,7,9]
// const max = Math.max(...arr)
// const min = Math.min(...arr)
// console.log({max,min});
//////////////////////////////////////
14//
// let obj = {
//     name:'ay 7aga',
//     age:25
// }
// function user(obj) {
// return Object.keys(obj)

// }
// console.log(user(obj));
/////////////////////////////////
//15
// let x = "The quick brown fox"
// console.log(x.split(" "));
/////////////////////////////////////






