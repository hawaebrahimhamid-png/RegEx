// string search()
let str = "abebe beso bela!";
let n = str.search("beso");
console.log(n); //return the index

// with regular RegExp

let stri = "abebe beso bela!";
let m = stri.search(/beso/i); // i is case sensetive
console.log(m);

//
// let str1 = "abebe beso bela!";
// let b = str1.search(/beso/);
// console.log(b);

// // string replace()
let strin = "abebe beso bela!";
let u = str.replace(/bela/i, "teta");
console.log(u);

let st = "abebe beso bela!";
let r = st.replace(/b/g, "B");
console.log(r);

// string match()
let ha = "abebe beso bela";
let a = ha.match(/bela/i);
let b = ha.match(/be/g);
console.log(a);
console.log(b);

// test()

let z = "abebe beso bela";
let patt = /bela/i;
let result = patt.test(str);
console.log(result);
//
let phonepattern = /^(([0-9]*)|(([0-9]*)\.([0-9]*)))$/;
let testnumber = "123-456-7890";
console.log(phonepattern.test(testnumber));

// excu()
let w = "abebe beso bela!";
let patte = /bela/g;
let result2 = patte.exec(w);
console.log(result2);
