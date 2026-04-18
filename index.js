function square(num){
 return num*num;
}
function sum (numbers) {
return numbers==[]?0:numbers.reduce((acc,val)=>acc+val,0);
}