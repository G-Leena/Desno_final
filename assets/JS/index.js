
document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. NAVBAR STICKY LOGIC ---
    const navbar = document.getElementById("navbar");
    if (navbar) {
        const stickyPoint = navbar.offsetTop;
        window.onscroll = () => {
            if (window.pageYOffset > stickyPoint) {
                navbar.style.position = "fixed";
                navbar.style.top = "0";
                navbar.style.width = "100%";
                navbar.style.zIndex = "9999";
            } else {
                navbar.style.position = "relative";
            }
        };
    }

    // --- 2. RESPONSIVENESS LOGIC (Laptop vs Mobile) ---
   

    function checkResponsiveness() {
    const laptopMenu = document.querySelector("#navbar ul:not(.sidebar)");
    const menuButton = document.querySelector(".menu-button");
    const sidebar = document.querySelector(".sidebar");

    if (window.innerWidth > 800) {
        // Laptop View
        if (laptopMenu) {
            laptopMenu.style.display = "flex";
            laptopMenu.style.justifyContent = "center";
            laptopMenu.style.width = "100%";
        }
        if (menuButton) menuButton.style.display = "none";
        if (sidebar) sidebar.style.display = "none"; // Badi screen par band rakhein
    } else {
        // Mobile View
        if (laptopMenu) {
            laptopMenu.style.display = "flex";
            laptopMenu.style.justifyContent = "flex-start"; // Hamburger left mein
        }
        if (menuButton) menuButton.style.display = "block";
        
        
    }
}
    window.addEventListener('resize', checkResponsiveness);
    checkResponsiveness();

    // --- 3. MAIN HEADER SLIDER LOGIC ---
   const slides = document.querySelectorAll('.slide');
    const contentHeader = document.querySelector('.content_header');
    const contentPara = document.querySelector('.content-flexbox p');
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');
    const currentNumDisplay = document.getElementById('current');

    let currentIndex = 0;

    // 2. Slider Data (Sirf text badlega, design wahi rahegi)
    const sliderData = [
        {
            title: "Autos & <br> Transportation",
            desc: "1 Our premium transport services take your business to new heights.Our premium transport services take your business to new heights."
        },
        {
            title: "Global <br> Logistics",
            desc: "2 Our premium transport services take your business to new heights.Our premium transport services take your business to new heights."
        },
        {
            title: "Air & Sea <br> Freight",
            desc: "3 Our premium transport services take your business to new heights.Our premium transport services take your business to new heights."
        }
    ];

    // 3. Main Update Function
    function updateSlider(index) {
        if (!slides.length || !contentHeader || !contentPara) return;

        // Photo Update (Smooth transition ke sath)
        slides.forEach(slide => {
            slide.style.opacity = "0";
            slide.classList.remove('active');
        });
        slides[index].style.opacity = "1";
        slides[index].classList.add('active');

        // Text Content Update (Aapki CSS classes disturb nahi hongi)
        // .innerHTML use kiya hai taaki <br> kaam kare
        contentHeader.innerHTML = sliderData[index].title; 
        contentPara.textContent = sliderData[index].desc;

        // Number update
        if (currentNumDisplay) {
            currentNumDisplay.innerText = (index + 1).toString().padStart(2, '0');
        }
    }

    // 4. Buttons Click Logic (Manual Control)
    if (nextBtn) {
        nextBtn.onclick = (e) => {
            e.preventDefault();
            currentIndex = (currentIndex + 1) % slides.length;
            updateSlider(currentIndex);
        };
    }

    if (prevBtn) {
        prevBtn.onclick = (e) => {
            e.preventDefault();
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            updateSlider(currentIndex);
        };
    }

    // Pehli baar load hone par pehla content set karein
    updateSlider(0);


    // --- 4. TESTIMONIAL SLIDER LOGIC ---
    const testimonialContainer = document.querySelector('.testimonial-inner-container');
    const tPrevBtn = document.querySelector('.prev');
    const tNextBtn = document.querySelector('.next');

    const handleTShow = (direction, clickedBtn) => {
        const boxes = document.querySelectorAll('.testimonial-commentbox');
        if (!testimonialContainer || boxes.length === 0) return;

        tPrevBtn.classList.remove('active-btn');
        tNextBtn.classList.remove('active-btn');
        clickedBtn.classList.add('active-btn');

        const boxWidth = boxes[0].offsetWidth + 20;
        if (direction === 'next') {
            testimonialContainer.scrollBy({ left: boxWidth, behavior: 'smooth' });
        } else {
            testimonialContainer.scrollBy({ left: -boxWidth, behavior: 'smooth' });
        }
    };

    if (tNextBtn) tNextBtn.addEventListener('click', function() { handleTShow('next', this); });
    if (tPrevBtn) tPrevBtn.addEventListener('click', function() { handleTShow('prev', this); });

    // --- 5. GALLERY DATE LOGIC ---
    const galleryItems = document.querySelectorAll(".gallery-item");
    galleryItems.forEach((item) => {
        const today = new Date();
        const dayElement = item.querySelector(".day");
        const monthElement = item.querySelector(".month");
        if (dayElement) dayElement.textContent = today.getDate();
        if (monthElement) monthElement.textContent = monthNames[today.getMonth()];
    });
});

// --- GLOBAL SIDEBAR FUNCTIONS ---
function showSidebar() {
    const sidebar = document.querySelector(".sidebar");
    if (sidebar) {
        // Normal flex ki jagah setProperty
        sidebar.style.setProperty("display", "flex", "important");
    }
}

function hideSidebar() {
    const sidebar = document.querySelector(".sidebar");
    if (sidebar) {
        sidebar.style.setProperty("display", "none", "important");
    }
}