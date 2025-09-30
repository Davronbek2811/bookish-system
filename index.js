let boxer = document.getElementById('boxer');

fetch("https://jsonplaceholder.typicode.com/users")
.then((res) => res.json())
.then((data) => data.map((item) =>{
    const box = document.createElement('div');
    box.innerHTML = `
    <h1>${item.name}</h1>
    <h1>${item.username}</h1>
    <h1>${item.email}</h1>
    `
    box.classList.add('box');
    boxer.appendChild(box);
}))
.catch((error) => console.log(error.messege))
.finally(() => console.log("Hammaga rahmat ish tugadi, hayr!!!"))

