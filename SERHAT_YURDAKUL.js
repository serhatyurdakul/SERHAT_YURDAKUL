(() => {
  let products = [];
  let favorites = [];

  const loadProducts = () => {
    const savedFavorites = localStorage.getItem("favorites");
    if (savedFavorites) {
      favorites = JSON.parse(savedFavorites);
    }

    const savedProducts = localStorage.getItem("products");
    if (savedProducts) {
      products = JSON.parse(savedProducts);
      buildHTML();
    } else {
      fetch(
        "https://gist.githubusercontent.com/sevindi/8bcbde9f02c1d4abe112809c974e1f49/raw/9bf93b58df623a9b16f1db721cd0a7a539296cf0/products.json"
      )
        .then((response) => response.json())
        .then((data) => {
          products = data;
          localStorage.setItem("products", JSON.stringify(products));
          buildHTML();
        })
        .catch(console.error);
    }
  };

  const init = () => {
    if (window.location.pathname !== "/") {
      console.log("wrong page");
      return;
    }

    loadProducts();
    buildCSS();
  };

  const buildProductCard = (product) => {
    const hasDiscount = product.price !== product.original_price;
    const discountPercent = hasDiscount
      ? Math.round(
          ((product.original_price - product.price) / product.original_price) *
            100
        )
      : 0;

    const isFavorite = favorites.includes(product.id);
    return `
    <div class="sy-product-card" data-product-id="${product.id}">
      <a href="${product.url}" target="_blank" class="sy-product-link">
        <img src="${product.img}" alt="${product.name}" class="sy-product-img">
        <div class="sy-product-info">
          <p class="sy-product-brand">${product.brand}</p>
          <p class="sy-product-name">${product.name}</p>
          <div class="sy-product-price">
            ${
              hasDiscount
                ? `
              <div>
                <span class="sy-price-original">${product.original_price.toFixed(
                  2
                )} TL</span>
                <span class="sy-discount-percent">%${discountPercent}</span>
              </div>
              <div>
                <span class="sy-price-discount">${product.price.toFixed(
                  2
                )} TL</span>
              </div>
            `
                : `
              <div class="sy-price-top-line"></div>
              <div>
                <span class="sy-price-normal">${product.price.toFixed(
                  2
                )} TL</span>
              </div>
            `
            }
          </div>
        </div>
      </a>
      <button class="sy-heart-btn" data-product-id="${product.id}">
        ${
          isFavorite
            ? `
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" class="sy-heart-icon">
            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <path d="M6.979 3.074a6 6 0 0 1 4.988 1.425l.037 .033l.034 -.03a6 6 0 0 1 4.733 -1.44l.246 .036a6 6 0 0 1 3.364 10.008l-.18 .185l-.048 .041l-7.45 7.379a1 1 0 0 1 -1.313 .082l-.094 -.082l-7.493 -7.422a6 6 0 0 1 3.176 -10.215z" />
          </svg>
        `
            : `
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="sy-heart-icon">
            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572" />
          </svg>
        `
        }
      </button>
      <button class="sy-add-to-cart-btn">Sepete Ekle</button>
    </div>
  `;
  };

  const buildHTML = () => {
    const productsHTML = products
      .map((product) => buildProductCard(product))
      .join("");

    const html = `
        <div class="sy-carousel-container">
          <h2 class="sy-carousel-title">Beğenebileceğinizi Düşündüklerimiz</h2>
          <button class="sy-nav-btn sy-nav-prev" aria-label="Önceki">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
              <path d="M5 12l14 0" />
              <path d="M5 12l6 6" />
              <path d="M5 12l6 -6" />
            </svg>
          </button>
          <button class="sy-nav-btn sy-nav-next" aria-label="Sonraki">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
              <path d="M5 12l14 0" />
              <path d="M13 18l6 -6" />
              <path d="M13 6l6 6" />
            </svg>
          </button>
          <div class="sy-carousel-wrapper">
            ${productsHTML}
          </div>
        </div>
    `;
    const container = document.querySelector(
      ".Section2A eb-product-carousel .container"
    );
    container.insertAdjacentHTML("afterbegin", html);
    setEvents();
  };

  const buildCSS = () => {
    const css = `
    
      .sy-carousel-wrapper{   
        padding: 20px 0;
        display: flex;
        gap: 20px;
        overflow-x: auto;
      }

      .sy-carousel-container{
        position: relative;
      }

      .sy-carousel-title{
        background-color: #fef6eb; 
        color: #f28e00;
        font-size: 24px;
        font-weight: 600;
        padding: 20px 60px;
        margin: 0;
        border-radius: 30px 30px 0 0;
      }

      .sy-nav-btn{
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        width: 40px;
        height: 40px;
        border-radius: 50px;
        border: none;
        background-color: #fef6eb;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10;
      }

      .sy-nav-btn svg{
        color: #f28e00;
      }

      .sy-nav-prev{
        left: -65px;
      }

      .sy-nav-next{
        right: -65px;
      }  
      
      .sy-product-card{
        border: 1px solid #f2f5f7;
        border-radius: 8px;
        font-size: 12px;
        background-color: white;
        position: relative;
        cursor: pointer;
        min-width: 240px;
        flex-shrink: 0;
        display: flex;
        flex-direction: column;
      }

      @media (min-width: 576px) {
        .sy-product-card{
          width: 245px;
        }
      }

      @media (min-width: 768px) {
        .sy-product-card{
          width: 335px;
        }
      }

      @media (min-width: 992px) {
        .sy-product-card{
          width: 297px;
        }
      }

      @media (min-width: 1280px) {
        .sy-product-card{
          width: 370px;
        }
      }

      @media (min-width: 1480px) {
        .sy-product-card{
          width: 301px;
        }
      }

      @media (min-width: 1580px) {
        .sy-product-card{
          width: 242px;
        }
      }

      .sy-product-card:hover{
        border-color: #7d7d7d;
      }

      .sy-product-link{
        display: flex;
        flex-direction: column;
        flex: 1;
        text-decoration: none;
        color: inherit;
      }

      .sy-product-link:hover{
        color: inherit;
        text-decoration: none;
      }

      .sy-product-img{
        width: 100%;
        display: block;
      }

      .sy-product-info{
        padding: 0 10px 13px;
        display: flex;
        flex-direction: column;
        flex: 1;
      }

      .sy-product-brand{
        font-weight: 600;
        margin: 0;
      }

      .sy-product-name{
        margin: 5px 0;
      }

      .sy-product-price{
        padding: 6px 10px 15px;
        margin-top: auto;
          font-weight: 700;
      }

      .sy-price-original{
        text-decoration: line-through;
        color: #2b2f33;
        margin-right: 5px;
      }

      .sy-price-discount{
        color: #00a365;
        font-weight: 700;
        font-size: 20px;
        margin-right: 5px;
      }

      .sy-discount-percent{
        color: #00a365;
        font-size: 20px;
        font-weight: 700;
        margin-left: 5px;
      }

      .sy-price-normal{
        color: #2b2f33;
        font-weight: 700;
        font-size: 20px;
      }

      .sy-price-top-line{
        min-height: 20px;
      }

      .sy-heart-btn{
        position: absolute;
        top: 10px;
        right: 10px;
        width: 40px;
        height: 40px;
        border-radius: 50px;
        border: none;
        background: white;
        cursor: pointer;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      }

      .sy-heart-btn .sy-heart-icon{
        color: #f28e00;
      }

      .sy-add-to-cart-btn{
        background-color: #fef6eb;
        color: #f28e00;
        border: none;
        border-radius: 30px;
        font-size: 14px;
        font-weight: 700;
        padding: 10px 20px;
        cursor: pointer;
        width: 80%;
        margin: auto 10% 20px;
      }
    `;

    const style = document.createElement("style");
    style.className = "carousel-style";
    style.innerHTML = css;
    document.head.appendChild(style);
  };

  const setEvents = () => {
    const wrapper = document.querySelector(".sy-carousel-wrapper");
    const prevBtn = document.querySelector(".sy-nav-prev");
    const nextBtn = document.querySelector(".sy-nav-next");

    const scroll = (direction) => {
      const card = document.querySelector(".sy-product-card");
      if (!card) return;

      const gap = 20;
      const step = card.offsetWidth + gap;

      wrapper.scrollBy({
        left: direction === "next" ? step : -step,
        behavior: "smooth"
      });
    };

    prevBtn.addEventListener("click", () => scroll("prev"));
    nextBtn.addEventListener("click", () => scroll("next"));

    const heartBtns = document.querySelectorAll(".sy-heart-btn");
    heartBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        const productId = Number(btn.dataset.productId);
        
        if (favorites.includes(productId)) {
          favorites = favorites.filter(id => id !== productId);
          btn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="sy-heart-icon">
              <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
              <path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572" />
            </svg>
          `;
        } else {
          favorites.push(productId);
          btn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" class="sy-heart-icon">
              <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
              <path d="M6.979 3.074a6 6 0 0 1 4.988 1.425l.037 .033l.034 -.03a6 6 0 0 1 4.733 -1.44l.246 .036a6 6 0 0 1 3.364 10.008l-.18 .185l-.048 .041l-7.45 7.379a1 1 0 0 1 -1.313 .082l-.094 -.082l-7.493 -7.422a6 6 0 0 1 3.176 -10.215z" />
            </svg>
          `;
        }
        
        localStorage.setItem("favorites", JSON.stringify(favorites));
      });
    });

    const addToCartBtns = document.querySelectorAll(".sy-add-to-cart-btn");
    addToCartBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        console.log("sepete eklendi");
      });
    });
  };
  init();
})();

