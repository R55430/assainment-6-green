

let allPlants = []; 

//  Load Categories 
const loadCategories = (categories) => {
    fetch('https://openapi.programming-hero.com/api/categories')
        .then(res => res.json())
        .then(json => displayCategories(json.categories)) 
}

const displayCategories = (categories) => {
    const categoriesContainer = document.getElementById("categories-container");
    categoriesContainer.innerHTML = ""; 

    
    // extra button for All
    const allBtn = document.createElement("div");
    allBtn.innerHTML = `
        <button onclick="displayAllPlants(allPlants)" 
          class="btn btn-ghost text-[#1F2937]">All Trees</button>`;
    categoriesContainer.appendChild(allBtn);

    for (let category of categories) {
        const categoryDiv = document.createElement("div");

        categoryDiv.innerHTML = `
            <button id="category-btn-${category.category_name}" onclick="filterByCategory('${category.category_name}')" class="btn btn-ghost text-[#1F2937] ">
              ${category.category_name}
            </button>`;    

        categoriesContainer.appendChild(categoryDiv);
    }
}

loadCategories();


//  Load All Plants 
const loadAllCategories = () => {
    fetch('https://openapi.programming-hero.com/api/plants')
        .then(res => res.json())
        .then(json => {
            allPlants = json.plants; 
            displayAllPlants(allPlants); 
        })
}


//  Filter by Category
const filterByCategory = (categoryName) => {
    const filtered = allPlants.filter(plant => plant.category === categoryName);

    displayAllPlants(filtered);
}


// Display Plants 
const displayAllPlants = (plants) => {
    const allPlantsContainer = document.getElementById("plants-items");
    allPlantsContainer.innerHTML = ""; 

    for (let plant of plants) {
        const allPlantsDiv = document.createElement("div");
allPlantsDiv.innerHTML = `
    <div class="p-3 bg-white rounded-xl">
  <div class="p-1 rounded-xl">
    
  <img class="w-[311px] h-[186px] rounded-xl" src="${plant.image}" alt="">
     <h2 class="font-semibold text-[14px] mt-[10px]">${plant.name}</h2>
     
  <p class="text-[12px] mt-[8px]">${plant.description.slice(0, 100)}</p>
  <div class="flex justify-between mt-[8px]">
  <h2 class="text[#15803D] w-[116px] h-[28px] p-[5px] text-[13px] bg-[#DCFCE7] rounded-xl">${plant.category}</h2>
  <h2 class="font-semibold text-[14px]">৳${plant.price}</h2>
  </div>


  <button class="w-full h-[43px] bg-[#15803D] rounded-2xl text-white font-semibold mt-[15px]">Add to Cart</button>
    </div>
    </div>`;  

 allPlantsContainer.appendChild(allPlantsDiv);
    }
}

loadAllCategories();
