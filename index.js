const thumbnailsContainer = document.querySelector('.thumbnails');
const previewImage = document.querySelector('.preview-image');

thumbnailsContainer.addEventListener('click', (e) => {
    const clickedThumb = e.target.closest('.thumb-item');
    if (!clickedThumb) return;

    previewImage.src = clickedThumb.src;
});
