const categoryContainer = document.getElementById('categoryContainer')
const plantContainer = document.getElementById('plantContainer')
const loadingContainer = document.getElementById('loading')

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
        const { image, name, description, category, price } = plant
        const div = document.createElement('div')

        div.innerHTML = `
         <div class=" bg-base-100 shadow-sm ">
                <figure>
                    <img src="${image}" alt="Shoes" class="w-full h-56" />
                </figure>
                <div class="p-2">
                    <h2 class="card-title">${name}</h2>
                    <p class="line-clamp-2">${description}</p>
                    <div class="badge badge-outline badge-success my-2">${category} </div>
                    <div class="card-actions justify-between items-center my-4">
                        <p> $ <span> ${price}</p>
                        <button class="btn btn-success">Buy Now</button>
                    </div>
                </div>
            </div> 
        `
        plantContainer.append(div)
    })
    loadingOff()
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