document.addEventListener('DOMContentLoaded', function() {
    new Splide('#splide1', {
        type: 'loop',
        breakpoints: {
            1920: { perPage: 4 },
            768: { perPage: 3 },
            460: { perPage: 2 }
        },
        perMove: 1,
        gap: '1rem',
        pagination: true,
        arrows: true
    }).mount();
    new Splide('#splide2', {
        type: 'loop',
        breakpoints: {
            1920: { perPage: 4 },
            768: { perPage: 3 },
            460: { perPage: 2 }
        },
        perMove: 1,
        gap: '1rem',
        pagination: true,
        arrows: true
    }).mount();
    new Splide('#splide3', {
        type: 'slide',
        breakpoints: {
            1920: { perPage: 5 },
            1024: {
                grid: {
                    cols: 3,
                    gap: {
                        row: '40px',
                        col: '40px',
                    },
                },
            },
            460: { perPage: 4 }
        },
        perMove: 1,
        pagination: true,
        arrows: true,
    }).mount();
});