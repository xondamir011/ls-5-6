// let input = document.getElementById('input')
// let ulTO = document.getElementById('ulTO')
// let ulFrom  = document.getElementById('ulFrom')
// let btnFrom = document.getElementById('btnFrom')
// let btnto = document.getElementById('btnto')
// let sentBtn = document.getElementById('sentBtn')

// let fromValyuta = 'USD'
// let ToValyuta = 'UZS'
// let AmountValyuta = 100

// async function ValyutchikXondamir(amount, from, to) {
//     try {
//         let api_key = 'cur_live_4CgLE0QT2ewMnKSAtOE2T6qdvGMgSNmT'
//         let url = `https://api.currencyapi.com/v3/latest?apikey=${api_key}&base_currency=${from}`
        
//         const response = await fetch(url);
//         const result = await response.json();
//         renderUl(result.data)
//           console.log(data);

//         const rate = result.data[to].value
//         return (amount * rate).toFixed(2)
//     } catch (error) {
//         console.error(error);
//     }
// }

//   function renderUl (item) {
//     btnFrom.addEventListener('click', () => {
//      ulFrom.classList.remove('hidden')
//     for (const key in item) {
//      console.log(key);
     
//      const li = document.createElement('li')
//      let flag_code = key.slice(0 ,2).toLowerCase();
//      let img = `https://flagcdn.com/24x18/${flag_code}.png`;
//       console.log(img);
//     li.classList.add('flex', 'items-center' , 'flex-row' , 'justify-center')

//       li.innerHTML = `
//         <img src="${img}" alt="">
//          <p>${key}</p>
      
//       `
//       li.addEventListener('click', () =>{
//         fromValyuta = key
//          console.log(fromValyuta);
         
//       })


//       ulFrom.append(li)
//     }
//  });
// }

// sentBtn.addEventListener('click' , () =>{
//  ValyutchikXondamir(AmountValyuta, fromValyuta, ToValyuta).then(result =>{
//   console.log(result);
 
// })

// })

let input = document.getElementById('input');
let ulTO = document.getElementById('ulTO');
let ulFrom  = document.getElementById('ulFrom');
let btnFrom = document.getElementById('btnFrom');
let btnTO = document.getElementById('btnTO');
let sentBtn = document.getElementById('sentBtn');

let fromValyuta = 'USD';
let ToValyuta = 'UZS';

async function ValyutchikXondamir(amount, from, to) {
    try {
        let api_key = 'cur_live_4CgLE0QT2ewMnKSAtOE2T6qdvGMgSNmT';
        let url = `https://api.currencyapi.com/v3/latest?apikey=${api_key}&base_currency=${from}`;
        
        const response = await fetch(url);
        const result = await response.json();

        renderUl(result.data, ulFrom, 'from');
        renderUl(result.data, ulTO, 'to');

        const rate = result.data[to].value;
        return (amount * rate).toFixed(2);
    } catch (error) {
        console.error(error);
    }
}

function renderUl(item, container, type) {
    container.innerHTML = ""
    for (const key in item) {
        let flag_code = key.slice(0, 2).toLowerCase();
        let img = `https://flagcdn.com/24x18/${flag_code}.png`;

        let li = document.createElement('li');
        li.classList.add('flex', 'items-center', 'gap-2', 'cursor-pointer', 'px-2', 'py-1', 'hover:bg-gray-100');

        li.innerHTML = `
        <img src="${img}" alt="">
        <p>${key}</p>
        `
        ;

        li.addEventListener('click', () => {
            if (type === 'from') {
                fromValyuta = key;
                console.log("From:", fromValyuta);
            } else {
                ToValyuta = key;
                console.log("To:", ToValyuta);
            }
        });

        container.append(li);
    }
}

btnFrom.addEventListener('click', (e) => {
    e.preventDefault();
    ulFrom.classList.toggle('hidden');
});

btnTO.addEventListener('click', (e) => {
    e.preventDefault();
    ulTO.classList.toggle('hidden');
});

sentBtn.addEventListener('click', (e) => {
    e.preventDefault();
    let amount = parseFloat(input.value);
    if (isNaN(amount)) {
        alert("Iltimos, son kiriting 🙃!");
        return;
    }
    ValyutchikXondamir(amount, fromValyuta, ToValyuta).then(result => {
        alert(`${amount} ${fromValyuta} = ${result} ${ToValyuta}`);
    });
});