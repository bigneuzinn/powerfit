const products = [
    {
        id: 1,
        name: "Esteira Profissional EliteRun",
        description: "Esteira de alto desempenho com motor 3.0 HP, inclinação automática e sistema de amortecimento.",
        price: 8999.90,
        image: "esteira.jpg"
    },
    {
        id: 2,
        name: "Bicicleta Ergométrica ProCycle",
        description: "Bicicleta ergométrica com 16 níveis de resistência, monitor cardíaco e design ergonômico.",
        price: 4599.90,
        image: "bicicleta.jpg"
    },
    {
        id: 3,
        name: "Halteres Ajustáveis PowerGrip",
        description: "Conjunto de halteres ajustáveis de 5kg a 25kg, com sistema de troca rápida de pesos.",
        price: 1299.90,
        image: "halteres.jpg"
    },
    {
        id: 4,
        name: "Banco de Musculação Multi-Função",
        description: "Banco ajustável para supino, inclinado e declinado, com estrutura reforçada de aço.",
        price: 899.90,
        image: "banco.jpg"
    },
    {
        id: 5,
        name: "Kit Kettlebell SteelFit",
        description: "Conjunto de 3 kettlebells (8kg, 12kg e 16kg) em aço revestido para melhor aderência.",
        price: 699.90,
        image: "kettlebell.jpg"
    },
    {
        id: 6,
        name: "Elásticos de Resistência Pro",
        description: "Kit com 5 elásticos de diferentes resistências para treino funcional e reabilitação.",
        price: 199.90,
        image: "elasticos.jpg"
    }
];

const testimonials = [
    {
        id: 1,
        text: "Os equipamentos da PowerFit transformaram minha academia. Meus clientes adoram a qualidade e durabilidade dos produtos.",
        author: "Sofia",
        role: "Proprietária da Academia Iron",
        image: "user.jpg"
    },
    {
        id: 2,
        text: "Como personal trainer, recomendo os equipamentos da PowerFit pela ergonomia e segurança que oferecem aos meus alunos.",
        author: "Laura",
        role: "Personal Trainer",
        image: "user.jpg"
    },
    {
        id: 3,
        text: "Depois de trocar nossos equipamentos pela linha PowerFit, tivemos um aumento significativo na satisfação dos alunos.",
        author: "João",
        role: "Gerente da Fit Club",
        image: "user.jpg"
    }
];

function renderProducts() {
    const container = document.getElementById('products-container');
    
    products.forEach(product => {
        const imagePath = 'img/' + product.image;
        
        const productHTML = `
            <div class="product-card">
                <div class="product-img">
                    <img src="${imagePath}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                    <div class="product-price">R$ ${product.price.toFixed(2).replace('.', ',')}</div>
                    <a href="#" class="btn">Comprar</a>
                </div>
            </div>
        `;
        
        container.innerHTML += productHTML;
    });
}

function renderTestimonials() {
    const container = document.getElementById('testimonials-container');
    
    testimonials.forEach(testimonial => {
        const imagePath = 'img/' + testimonial.image;
        
        const testimonialHTML = `
            <div class="testimonial-card">
                <p class="testimonial-text">"${testimonial.text}"</p>
                <div class="testimonial-author">
                    <div class="author-img">
                        <img src="${imagePath}" alt="${testimonial.author}">
                    </div>
                    <div class="author-info">
                        <h4>${testimonial.author}</h4>
                        <p>${testimonial.role}</p>
                    </div>
                </div>
            </div>
        `;
        
        container.innerHTML += testimonialHTML;
    });
}

document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    renderTestimonials();
});
