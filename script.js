let n = +prompt("Kvadrat qlw ucu son kirit")
let box = ""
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