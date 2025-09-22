const products = [
    {
        id: "01",
        image: "",
        title: "Product 1",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam, similique!",
        price: 100
    },
    {
        id: "02",
        image: "",
        title: "Product 2",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam, similique!",
        price: 200
    },
];

const productContainer = document.querySelector(".products");
const form = document.querySelector(".addForm");
const addBtn = document.querySelector(".add");
const closeBtn = document.querySelector(".cancel");
const titleInput = document.getElementById("Title");
const descriptionInput = document.getElementById("Description");
const imageInput = document.getElementById("Image");
const priceInput = document.getElementById("Price");
const saveBtn = document.querySelector(".save");


const updateUi = () => {
    let html = ``;
    products.forEach((item)=>{
        html += `
        <div class="card">
            <div class="image">
                <img src="https://images.pexels.com/photos/267301/pexels-photo-267301.jpeg?_gl=1*1ru2zu5*_ga*MTg1MTE0MjczMi4xNzU4MzY2NzA1*_ga_8JE65Q40S6*czE3NTgzNjY3MDQkbzEkZzAkdDE3NTgzNjY3MDQkajYwJGwwJGgw" alt="">
            </div>
            <div class="details">
                <h1 class="title">${item.title}</h1>
                <p class="description">${item.description}</p>
                <div class="price">
                    <span>$${item.price}</span>
                    <span class="discount">$120</span>
                </div>
                <button class="addToCart add">Add To Cart</button>
            </div>
        </div>
        `;
    });
    productContainer.innerHTML = html;
};

updateUi();


addBtn.addEventListener("click", () => {
    form.classList.remove("hidden");
});

const hideForm = (e)=> {
    e.preventDefault()
    form.classList.add("hidden")
}
closeBtn.addEventListener("click", hideForm);

saveBtn.addEventListener("click", (e)=>{
    e.preventDefault()
    const title = titleInput.value;
    const description = descriptionInput.value;
    const image = imageInput.value;
    const price = priceInput.value;

    const newItem = {
        id: "01",
        image: image,
        title: title,
        description: description,
        price: price
    }

    products.push(newItem);
    updateUi();
    hideForm(e);

    titleInput.value = "";
})