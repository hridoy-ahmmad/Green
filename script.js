const loadCategory = async () => {
    try {
        const url = 'https://openapi.programming-hero.com/api/categories'
        const res = await fetch(url)
        const data = await res.json()
        displayCategoryData(data.categories);

    } catch (error) {
        console.log(error);

    }
}
loadCategory()

const displayCategoryData = (categories) => {
    const CategoriesSec = document.getElementById('CategoriesSec')
    categories.forEach(category => {
        const newLI = document.createElement('li')
        newLI.className = 'font-semibold p-2 rounded-md border border-gray-200 hover:bg-green-400 cursor-pointer'
        newLI.innerText = `${category.category_name} `
        CategoriesSec.append(newLI)
    });


}