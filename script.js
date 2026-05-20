


(function () {

    const carousel =
    document.getElementById('carousel-example-generic');

    const slides =
    Array.from(
        carousel.querySelectorAll('.carousel-inner .item')
    );

    const prevBtn =
    document.getElementById('prevSlide');

    const nextBtn =
    document.getElementById('nextSlide');

    let currentIndex =
    slides.findIndex(slide =>
        slide.classList.contains('active')
    );

    

    const counters =
    document.querySelectorAll('.stat-num');

    let statsAnimated = false;

    function runCounters() {

        counters.forEach(counter => {

            counter.innerText = "0";

            const target =
            +counter.getAttribute('data-target');

            const increment = target / 100;

            function updateCounter() {

                const current =
                +counter.innerText;

                if (current < target) {

                    counter.innerText =
                    Math.ceil(current + increment);

                    setTimeout(updateCounter, 20);

                } else {

                    counter.innerText =
                    target.toLocaleString();
                }
            }

            updateCounter();

        });

    }

    
    function showSlide(index) {

        if (index < 0) {
            index = slides.length - 1;
        }

        if (index >= slides.length) {
            index = 0;
        }

        slides.forEach(slide => {
            slide.classList.remove('active');
        });

        slides[index].classList.add('active');

        

        if (slides[index].classList.contains("client-slide")) {

            const cards =
            slides[index].querySelectorAll(".client-card");

            cards.forEach(card => {
                card.classList.remove("show");
            });

            setTimeout(() => {

                cards.forEach((card, i) => {

                    setTimeout(() => {
                        card.classList.add("show");
                    }, i * 250);

                });

            }, 100);
        }

        

        if (
            slides[index].classList.contains("stats-slide")
            && !statsAnimated
        ) {

            runCounters();

            statsAnimated = true;
        }

        currentIndex = index;
    }

    

    function nextSlide() {
        showSlide(currentIndex + 1);
    }

    function prevSlide() {
        showSlide(currentIndex - 1);
    }

    prevBtn.addEventListener('click', (e) => {

        e.preventDefault();

        prevSlide();
    });

    nextBtn.addEventListener('click', (e) => {

        e.preventDefault();

        nextSlide();
    });

    

    document.addEventListener('keydown', (e) => {

        if (e.key === 'ArrowLeft') {

            prevSlide();

        } else if (e.key === 'ArrowRight') {

            nextSlide();
        }
    });

    

    const carouselInner =
    carousel.querySelector('.carousel-inner');

    let touchStartX = 0;
    let touchEndX = 0;

    carouselInner.addEventListener('touchstart', (e) => {

        touchStartX =
        e.changedTouches[0].screenX;
    });

    carouselInner.addEventListener('touchend', (e) => {

        touchEndX =
        e.changedTouches[0].screenX;

        if (touchEndX < touchStartX - 40) {

            nextSlide();

        } else if (touchEndX > touchStartX + 40) {

            prevSlide();
        }
    });

})();




window.addEventListener("load", () => {

    const slideTrack =
    document.querySelector(".slide-track");

    slideTrack.innerHTML += slideTrack.innerHTML;

    let scrollAmount = 0;
    let speed = 1;

    function autoSlide() {

        scrollAmount += speed;

        slideTrack.style.transform =
        `translateX(-${scrollAmount}px)`;

        const firstSetWidth =
        slideTrack.scrollWidth / 2;

        if (scrollAmount >= firstSetWidth) {

            scrollAmount = 0;

            slideTrack.style.transform =
            `translateX(0px)`;
        }

        requestAnimationFrame(autoSlide);
    }

    autoSlide();

});




window.addEventListener("load", () => {

    const cards =
    document.querySelectorAll(".client-card");

    cards.forEach((card, index) => {

        setTimeout(() => {

            card.classList.add("show");

        }, index * 300);

    });

});




// window.addEventListener("load", () => {

//     const modal =
//     document.getElementById("mymodal");

//     const closeButton =
//     document.getElementById("closeBtn");

//     setTimeout(() => {

//         modal.showModal();

//     }, 800);

//     closeButton.onclick = () => {

//         modal.classList.add("closing");

//         setTimeout(() => {

//             modal.close();

//             modal.classList.remove("closing");

//         }, 400);
//     };

// });

window.addEventListener("load", () => {

    const modal = document.getElementById("mymodal");
    const closeButton = document.getElementById("closeBtn");

    // OPEN MODAL ONLY IF NOT OPEN
    function openModal() {
        if (!modal.open) {
            modal.showModal();
        }
    }

    // AUTO OPEN
    setTimeout(() => {
        openModal();
    }, 800);

    // CLOSE MODAL
    closeButton.onclick = () => {

        modal.classList.add("closing");

        setTimeout(() => {

            modal.close();

            modal.classList.remove("closing");

        }, 350);
    };

});

// const button=document.getElementById("btn-btn-modal")

// button.addEventListener("click",()=>{
//     const modal =
//     document.getElementById("mymodal");

//     setTimeout(()=>{
//      modal.showModal()
//     },800)
// })


const button = document.getElementById("btn-btn-modal");

button.addEventListener("click", () => {

    const modal = document.getElementById("mymodal");

    if (!modal.open) {
        modal.showModal();
    }

});
