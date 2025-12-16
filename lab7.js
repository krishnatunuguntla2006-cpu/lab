// script.js - Experiment 7 Dynamic Book List

const books = [
  { id: 1, title: "The Alchemist", author: "Paulo Coelho", price: 350 },
  { id: 2, title: "Atomic Habits", author: "James Clear", price: 499 },
  { id: 3, title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", price: 399 },
  { id: 4, title: "Power of Subconscious Mind", author: "Joseph Murphy", price: 299 },
];

const container = document.getElementById('bookList');
const searchInput = document?.getElementById('search');
const sortSelect = document?.getElementById('sort');
const addSampleBtn = document?.getElementById('addSample');

function createBookCard(book){
  return `
    <div class="col-sm-6 col-md-4 col-lg-3">
      <div class="book-card p-3 h-100">
        <h5 class="card-title">${escapeHtml(book.title)}</h5>
        <p class="card-text mb-1">Author: ${escapeHtml(book.author)}</p>
        <p class="fw-semibold">Price: ₹${book.price}</p>
        <button class="btn btn-buy w-100 mt-2">Buy Now</button>
      </div>
    </div>
  `;
}

function escapeHtml(unsafe){
  return unsafe
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function render(list){
  container.innerHTML = list.map(createBookCard).join('');
}

function filterAndSort(){
  let list = [...books];
  const q = searchInput?.value?.toLowerCase()?.trim();
  if(q){
    list = list.filter(b => (b.title + ' ' + b.author).toLowerCase().includes(q));
  }

  const sortVal = sortSelect?.value;
  if(sortVal === 'price-asc') list.sort((a,b)=>a.price-b.price);
  if(sortVal === 'price-desc') list.sort((a,b)=>b.price-a.price);

  render(list);
}

if(searchInput){
  searchInput.addEventListener('input', filterAndSort);
}
if(sortSelect){
  sortSelect.addEventListener('change', filterAndSort);
}
if(addSampleBtn){
  addSampleBtn.addEventListener('click', ()=>{
    const newId = books.length + 1;
    const newBook = { id: newId, title: `New Book ${newId}`, author: 'Unknown', price: 250 };
    books.push(newBook);
    filterAndSort();
  });
}

// initial render
render(books);
