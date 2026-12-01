const btnCreate = document.querySelector('.btn-create');
const btnRemove = document.querySelector('.btn-remove');
const dynamicList = document.querySelector('.dynamic-list');

btnCreate.addEventListener('click', () => {
    const listItem = document.createElement('li');
    listItem.textContent = 'новый элемент списка';
    dynamicList.append(listItem);
});

btnRemove.addEventListener('click', () => {
    dynamicList.lastElementChild?.remove();
});
