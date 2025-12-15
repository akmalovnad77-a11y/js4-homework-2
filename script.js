let n = +prompt("Number insert !")
let box = ""
while (isNaN(n) || n == 0) {
     n = +prompt("Number insert !!!")
}
for (let i = 0; i < n; i++) {
   for (let j = 0; j < n; j++) {
    if(i == j || i==0  || i == n-1 || j == 0 || j == n-1 ){
        box +="⬛"
    }
    else{
        box +="⬜"
    }
   }
    console.log(box);
    box=""
}