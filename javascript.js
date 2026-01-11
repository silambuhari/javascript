// var a=10
// var b=20
// console.log(a+b)


// // arow function
// const students =(name) =>{
//     console.log('my name is:',name);
    
// };
// students("silambu")

// // function
// function hi(name){
//     console.log("hi:",name);   //--(console.log is print statements for the javascript)
    
// };
// hi("silambu")


// // array
// let a=['silambu','ram','sanjai','hari','velan'] 
// for(let i=0;i<a.length;i++){
//     console.log(a[i]);
// }


// // even numbers
// for(let i=0;i<20;i++){
//     if(i%2 ==0){
//      console.log(i,'is a even numbers');   
//     }
    
// }


// // odd number
// for(let i=0;i<20;i++){
//     if(i%2 !=0){
//      console.log(i,'is a odd numbers');   
//     }
    
// }


// // forEach 
// let a=['silambu','ram','hari','siva']

// a.forEach((aa)=>{
//     console.log(aa);
    
// })



// // map
// let a=['silambu','ram','hari','siva']

// let b=a.map((aa)=>{
//     console.log(aa);
    
// })



// // find (the find is a onliy one values )

// let a=['silambu','ram','hari','siva','saker','dfhui'];

// let b=a.find((aa)=>{
//   return  aa.length===5   // This correctly checks if the string length is 5
  
    
// });
//  console.log(b);



// filter (filter is a filter the value of array)
// let a=['silambu','ram','hari','siva','saker','htinfgt','hgdfrrt'];

// let b=a.filter((aa)=>{
//   return  aa.length===7   // This correctly checks if the string length is 5
  
    
// });
//  console.log(b);




// slize

// let furites=['apple','bannana','mango','orange','leman']

// let change=furites.slice(1,4)
// console.log(change)

// splice

// let furites=['apple','bannana','mango','orange','leman']

// furites.splice(1,1,"silambu");
// console.log(furites)




// reduce


// let count=[100,90,50,70]
// let add=count.reduce((curr,arr)=>{
//     return curr+arr;
    
// },10)
// console.log(add);


// string methodes

// 1)length
// let str="silambu sakthi";
// console.log(str.length);


// 2)cherAt
// let str="silambu sakthi";
// console.log(str.charAt(0));


// 3)indexof

// let str="silambu sakthi";
// console.log(str.indexOf("b"));


// 4)lastindexof

// let str="silambu sakthi";
// console.log(str.lastIndexOf("b"));



// 5)includes

// let str="silambu sakthi";
// console.log(str.includes("sakthi"));


// 6)startswith/endswith

// let str="silambu sakthi";
// console.log(str.startsWith("silambu"));
// console.log(str.endsWith("silambu"));

// 7)slice

// let str="silambu sakthi";
// console.log(str.slice(1,4));





// math methods


// 1)round
console.log(Math.round(2.4));

// 2)floor

console.log(Math.floor(4.9));

//3) ceil

console.log(Math.ceil(4.1));


//4) pow

console.log(Math.pow(2,3));

//5) max

console.log(Math.max(2,3));

// 6)min

console.log(Math.min(2,3));