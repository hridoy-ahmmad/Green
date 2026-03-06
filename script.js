const categoryContainer = document.getElementById('categoryContainer')
const plantContainer = document.getElementById('plantContainer')
const loadingContainer = document.getElementById('loading')
const my_modal_5 = document.getElementById('my_modal_5')
const totalPrice = document.getElementById('totalPrice')

const loadingOn = () => {
    loadingContainer.classList.remove('hidden')
    plantContainer.classList.add('hidden')
}
const loadingOff = () => {
    loadingContainer.classList.add('hidden')
    plantContainer.classList.remove('hidden')

}


// step-1
const loadCategory = async () => {
    try {
        const res = await fetch('https://openapi.programming-hero.com/api/categories')
        const data = await res.json()
        const categories = data.categories
        categories.forEach(category => {
            const newButton = document.createElement('button')
            newButton.className = 'btn categoryBtn '
            newButton.innerHTML = category.category_name
            newButton.onclick = () => selectedCategory(category.id, newButton)
            categoryContainer.append(newButton)
        });
    } catch (error) {
        alert('somossa hoice')
    }
}

// step-4
const selectedCategory = (category_Id, button) => {
    // console.log(category_Id, button);
    const allbtns = document.querySelectorAll('#categoryContainer button, #alltreesBtn')
    // console.log(allbtns);
    allbtns.forEach(btn => {
        btn.classList.remove('btn-success')
    })
    button.classList.add('btn-success')
    loadPlantById(category_Id)

}

// step-5 
const loadPlantById = async (id) => {
    try {
        loadingOn()
        const res = await fetch(`https://openapi.programming-hero.com/api/category/${id}`)
        const data = await res.json()
        console.log(data.plants);
        displayPlants(data.plants)
    } catch (error) {
        console.log(error);
    }
}

// step-2
const loadPlants = async () => {
    try {
        loadingOn()
        const res = await fetch('https://openapi.programming-hero.com/api/plants')
        const data = await res.json()
        displayPlants(data.plants);
    } catch (error) {

    }
}

// step-3
const displayPlants = (plants) => {

    plantContainer.innerHTML = ''
    plants.forEach(plant => {
        const { image, name, description, category, price, id } = plant
        const div = document.createElement('div')

        div.innerHTML = `
         <div class=" bg-base-100 shadow-sm ">
                <figure onclick=loadDetails(${id})>
                    <img src="${image}" alt="Shoes" class="w-full h-56 cursor-pointer" />
                </figure>
                <div class="p-2">
                    <h2  class="card-title cursor-pointer" onclick=loadDetails(${id})>${name}</h2>
                    <p class="line-clamp-2">${description}</p>
                    <div class="badge badge-outline badge-success my-2">${category} </div>
                    <div class="card-actions justify-between items-center my-4">
                        <p> $ <span> ${price}</p>
                        <button class="btn btn-success" onclick="addToCart('${name}', ${price} ,${id})">Add to cart</button>
                    </div>
                </div>
            </div> 
        `
        plantContainer.append(div)
    })
    loadingOff()
}

// Addo to cart
let cart = []
const cartContainer = document.getElementById('cartContainer')
const addToCart = (name, price, id) => {

    const existItem = cart.find(item => item.id === id)
    if (existItem) {
        existItem.quantity += 1
    } else {
        cart.push({
            name, price, id,
            quantity: 1
        })
    }
    displayCart()
    console.log(name, price, id);

}
const displayCart = () => {
    cartContainer.innerHTML = ''
    let total = 0
    cart.forEach(item => {
        total = total + item.price * item.quantity
        const newDiv = document.createElement('div')
        newDiv.innerHTML = ` <div class="card card-body bg-amber-100 my-5">
                <div class="flex justify-between text-xl items-center">
                    <div class="">
                        <p class=" font-bold">${item.name}</p>
                        <p >$ ${item.price} X ${item.quantity} </p>
                    </div>
                    <p class="text-right cursor-pointer" onclick ="removeCart(${item.id})" >X</p>
                </div>
                <p class="text-right text-xl"> ${item.price * item.quantity}  </p>
            </div>`
        cartContainer.append(newDiv)
    })
    totalPrice.innerHTML = total
}

// remove cart
const removeCart = (id) => {
    const updateCartElement = cart.filter(item => item.id != id)
    cart = updateCartElement
    displayCart()
}


// Step-6: "All trees" button-er jonno logic
const allTreesBtn = document.getElementById('alltreesBtn');
allTreesBtn.classList.add('btn-success')

allTreesBtn.onclick = () => {
    const allbtns = document.querySelectorAll('#categoryContainer button, #alltreesBtn')
    // console.log(allbtns);
    allbtns.forEach(btn => {
        btn.classList.remove('btn-success')
    })
    allTreesBtn.classList.add('btn-success')
    loadPlants();
};

loadPlants()
loadCategory()



const loadDetails = async (treeId) => {
    try {
        const res = await fetch(`https://openapi.programming-hero.com/api/plant/${treeId}`)
        const data = await res.json()
        const plant = data.plants
        showModalDetails(plant)
    } catch (error) {

    }
    my_modal_5.showModal()
}

const showModalDetails = (plant) => {
    my_modal_5.innerHTML = ''
    console.log(plant);
    const { image, name, description, category, price, id } = plant
    const newDiv = document.createElement('div')
    console.log(plant);

    newDiv.innerHTML = `
             <div class="modal-box">
            <h2 class="text-2xl font-bold text-green-800 mb-4">${name}</h2>

            <div class="rounded-xl overflow-hidden mb-6">
                <img src="${image}"
                    alt="" class="w-full h-56  object-cover" />
            </div>

            <div class="flex items-center gap-2 mb-4">
                <span class="text-gray-600 font-medium text-sm">Category:</span>
                <span class="bg-indigo-600 text-white text-xs px-3 py-1 rounded-lg font-semibold">
                    ${category}
                </span>
            </div>

            <p class="text-gray-500 text-sm leading-relaxed mb-6">
               ${description}
            </p>

            <div class="text-3xl font-bold text-green-600 mb-6">
               $ ${price}
            </div>
            <div class="modal-action">
                <form method="dialog">
                    <!-- if there is a button in form, it will close the modal -->
                    <button class="btn">Close</button>
                </form>
            </div>
        </div>
        `
    my_modal_5.append(newDiv)


}