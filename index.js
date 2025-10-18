let obj={
    name:"atika",
    age:20,
    gr:function(){
        console.log('atikazahra')
    }
}
console.log(obj)
obj.gr()

// arrray
let arr=[1,2,3,4,5];
console.log(arr[0]);

arr[2]=20;
console.log(arr)

let brr=new Array('attu','zahra',2,true);
console.log(brr);

let num=[1,2,2,3,4];
num.push(9);
num.pop();
num.shift();
num.unshift(0);
num.length;
num.includes(2);
num.slice(2,4);
console.log(num)
console.log(num.slice(2,4));

// let ar=[1,2,3];
// let ary=ar.map((num)=>{
//     return num*num;
// })
// console.log(ary);
// map
let ar=[1,2,3];
let ary=ar.map((num,index)=>{
    console.log(num);
    console.log(index);
})
// filter
let fr=[1,2,3,4,5,67];
let frr=fr.filter((num)=> num%2===0);
console.log(frr)

// reduce
let ra=[10,20,30];
let raa=ra.reduce((acc,curr)=>{
    return acc+curr;
},0)
console.log(raa)

// sort
let sor=[8,4,5,6,3,2,1];
sor.sort();
console.log(sor)