// PRODUCT DATA
const products = [
    {
        name: "Teak Coffee Table",
        price: "Rs.8000",
        desc: "Crafted from solid teak wood, adds timeless charm.",
        img: "https://images.unsplash.com/photo-1540574163026-643ea20ade25"
    },
    {
        name: "Teak Dining Table",
        price: "Rs.8000",
        desc: "Sleek dining table with natural wood finish.",
        img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
    },
    {
        name: "Teak Chest of Drawer",
        price: "Rs.8000",
        desc: "Modern design chest drawer with smooth finish.",
        img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
    }
];

// LOAD PRODUCTS
const productList = document.getElementById("productList");

products.forEach(p => {
    productList.innerHTML += `
        <div class="col-md-4 mt-4">
            <div class="card shadow product-card">
                <img src="${p.img}" class="card-img-top">
                <div class="card-body">
                    <h5>${p.name}</h5>
                    <p>${p.desc}</p>
                    <p class="fw-bold">${p.price}</p>
                    <button class="btn btn-warning">Shop now</button>
                    <button class="btn btn-dark">Add</button>
                </div>
            </div>
        </div>
    `;
});

// TESTIMONIALS
const testimonials = [
    { name: "Adelina", text: "Very good experience with tracking and fast delivery." },
    { name: "Client", text: "Good logistics and satisfied with service." },
    { name: "Aaron", text: "Furniture arrived before the promised date." }
];

const testimonialList = document.getElementById("testimonialList");

testimonials.forEach(t => {
    testimonialList.innerHTML += `
        <div class="col-md-4 mt-4">
            <div class="card p-3 shadow">
                <h5>${t.name}</h5>
                <p>${t.text}</p>
            </div>
        </div>
    `;
});

// FAQ
const faqs = [
    "Do you offer free delivery?",
    "How long will it take to receive my order?",
    "Can I return or exchange furniture after purchase?",
    "Is installation included with the purchase?",
    "How can I contact customer support?"
];

const faqList = document.getElementById("faqList");

faqs.forEach((faq, i) => {
    faqList.innerHTML += `
    <div class="accordion-item">
        <h2 class="accordion-header">
            <button class="accordion-button ${i !== 0 ? 'collapsed':''}" 
                    data-bs-toggle="collapse" data-bs-target="#faq${i}">
                ${faq}
            </button>
        </h2>
        <div id="faq${i}" class="accordion-collapse collapse ${i === 0 ? 'show':''}">
            <div class="accordion-body">
                Answer will be added dynamically.
            </div>
        </div>
    </div>`;
});
/* ------------------ WHY CHOOSE US (Dynamic) ------------------ */
const whyData = [
    {
        icon: "https://cdn-icons-png.flaticon.com/512/535/535239.png",
        title: "Free Shipping",
        text: "Free shipping for order above Rs.500"
    },
    {
        icon: "https://cdn-icons-png.flaticon.com/512/2913/2913134.png",
        title: "Flexible payments",
        text: "Multiple secure payment options"
    },
    {
        icon: "https://cdn-icons-png.flaticon.com/512/1827/1827272.png",
        title: "24 x 7 Support",
        text: "We support online all days"
    }
];


document.getElementById("whyTitle").innerHTML = `
    <h2 class="section-title">Why Choose Us</h2>
    <div class="title-underline">
        <span></span><span></span>
    </div>
`;

const whyContainer = document.getElementById("whyContainer");

whyData.forEach(item => {
    whyContainer.innerHTML += `
        <div class="col-md-4">
            <div class="why-item">
                <div class="why-icon">
                    <img src="${item.icon}" width="50">
                </div>
                <h4 class="why-title">${item.title}</h4>
                <p class="why-text">${item.text}</p>
            </div>
        </div>
    `;
});


/* ------------------ PRODUCT COLLECTION SECTION (Dynamic) ------------------ */

document.getElementById("productTag").innerHTML = `
    <div class="small-tag">→ Our products</div>
`;

document.getElementById("productTitle").innerHTML = `
    <h2 class="section-title">Our product collections</h2>
`;

document.getElementById("productUnderline").innerHTML = `
    <div class="title-underline-yellow">
        <span></span><span></span>
    </div>
`;

const filterButtons = [
    { label: "All Products", type: "outline" },
    { label: "Latest products", type: "active" },
    { label: "Featured products", type: "outline" },
    { label: "Best sellers", type: "outline" }
];

const filterContainer = document.getElementById("filterContainer");

filterButtons.forEach(btn => {
    filterContainer.innerHTML += `
        <button class="filter-btn ${btn.type}">${btn.label}</button>
    `;
});
