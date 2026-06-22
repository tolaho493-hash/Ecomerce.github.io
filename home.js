// =====================================Menu===========================
let getMenu = document.getElementById("menu");

let menu = [
    {
        menu: "Home",
        link: "http://127.0.0.1:5500/DOM/lesson.html/exercise/ex2.html"
    },
    {
        menu: "Product",
        link: "http://127.0.0.1:5500/DOM/lesson.html/exercise/ex1.html"
    },
    {
        menu: "About",
        link: "https://sites.google.com/d/1PCxAg7Sq3xqUrgat7WHbJMsu3pIJVEnk/p/1jEhfpjlXvm1H4i6kJfVgLne5z1oTnyAg/edit"
    },
    {
        menu: "Contact",
        link: "https://www.bbc.co.uk/learningenglish/"
    }
];

let menuResult = menu.map((m) => {
    return `
    <li>
        <a href="${m.link}">${m.menu}</a>
    </li>`;
}).join("");

getMenu.innerHTML = menuResult;
// ===================================== Product ===========================
let smg_error = document.getElementById("smg_error")
let productBox = document.getElementById("product_box")
let loading = document.getElementById("loading")
let searchProduct = document.getElementById("search_product")
let errorForm = document.getElementById("error_form")

function renderData(productRender){
    let  toHTML = productRender.map((item)=>{
        return`
         <div class="box">
                <div class="box-image">
                    <img src="${item.image}" alt="">
                </div>
                <div class="box-title">
                    <h5>${item.title}</h5>
                    <div class="btn-price">
                        <p class="ptice">${item.price}</p>
                        <div class="btn">
                            <button class="btn-same">View Detail</button>
                        </div>
                    </div>
                </div>
            </div>
        `
    }).join("")
productBox.innerHTML = toHTML

}

let products = []
async function fethDataFromApi(){
    loading.innerHTML = `<p>Loading....</p>`
    try{
        let response = await fetch("https://fakestoreapi.com/products")
         products = await response.json()
        // console.log(products)

        renderData(products)
    } catch(error){
        smg_error.innerHTML = `  <p>Cannot Get Data</p>`
    } finally{
        loading.style.display = "none"
    }
    

}
fethDataFromApi()
// ======input:ពេល searchProduct វាទៅស្វែងរកឈ្មោះ product 

searchProduct.addEventListener("input", () => {
    let resultSearch = searchProduct.value.toLowerCase();

    let finalResultSearch = products.filter((item) => {
        return item.title.toLowerCase().includes(resultSearch);
    });

    renderData(finalResultSearch);
});

//  =======form 

let productForm  = document.getElementById("product_form")
productForm.addEventListener("submit", (e) =>{
    e.preventDefault()
   let id = document.getElementById("id")
let name = document.getElementById("name")
let price = document.getElementById("price")
let smg = document.getElementById("smg")
   


    let valuedId = id.value.trim()
    let valuedName = name.value.trim()
    let valuedPrice = price.value.trim()
    let valuedSmg = smg.value.trim()


    
    // ================= VALIDATION =================
    if (valuedId === "" || valuedName === "" || valuedPrice === "" || valuedSmg === "") {
        errorForm.innerHTML = `<p style="color:red;">Please fill all fields!</p>`
        return
    }

    if (valuedPrice <= 0) {
        errorForm.innerHTML = `<p style="color:red;">Price must be greater than!</p>`
        return
    }

    // clear error
    errorForm.innerHTML = ""

    // ================= ADD TO TABLE =================
    let table = document.getElementById("product_table")

    table.innerHTML += `
    <tr>
        <td>${valuedId}</td>
        <td>${valuedName}</td>
        <td>${valuedPrice}</td>
        <td>${valuedSmg}</td>
        <td>
            <button>Edit</button>
            <button>Delete</button>
        </td>
    </tr>
    `

    // clear form
    productForm.reset()
    // console.log(valuedId,valuedName,valuedPrice,valuedPrice,valuedSmg)
} )