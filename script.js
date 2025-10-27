let today=new Date().toISOString().split('T');
let image=document.getElementById('image')
let para=document.getElementById('description')
let button=document.getElementById('button')
let div=document.getElementById('div');
let div1=document.getElementById('div1')
async function displaytoday() {`https://api.nasa.gov/planetary/apod?api_key=${'b2rTgLApW9BFLpiNPfIbjhBOhE0As7HdPMS9bh3d'}&date=${today[0]}`
    let res=await fetch();
    let data=await res.json()
    image.setAttribute('src',data.hdurl);
    para.innerText=data.explanation;
    
}
function pressbutton(){
    
    div.innerHTML=''
    div1.innerHTML=''
    let s=0;
    fetch(`https://api.nasa.gov/planetary/apod?api_key=b2rTgLApW9BFLpiNPfIbjhBOhE0As7HdPMS9bh3d&count=100`)
    .then((res)=>res.json())
    .then((data)=>{
        // console.log(data[0].explanation)
        for(let i=s;i<40;i++){
            let x=document.createElement('div')
            x.setAttribute('class','innerdiv')
            let ele=document.createElement('img');
            let explain=document.createElement('p')
            explain.setAttribute('class','text');
            explain.innerText=data[i].explanation.slice(0,140)+'...'
            // explain.style.border='2px black solid'
            ele.setAttribute('src',data[i].hdurl);
            
            ele.setAttribute('class','image');
            x.appendChild(ele)
            x.appendChild(explain)
            // x.style.border='2px black solid';
            div1.appendChild(x)
            console.log(data[i])
            
            
        }
        div1.appendChild(div)
    })
}
button.onclick=pressbutton;
displaytoday();