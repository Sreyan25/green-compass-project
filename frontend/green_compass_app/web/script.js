document.addEventListener('DOMContentLoaded', () => {

    // --- DATA ---
    // All hotel data is stored here. Using real image URLs for a professional look.
    const allHotels = [
        { id: 1, name: 'Coconut Lagoon CGH Earth', location: 'Kumarakom, Kerala', price: 5500, rating: 4.8, img: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg', description: 'Experience the serene backwaters of Kerala in traditional Tharavadu cottages. A perfect blend of nature and luxury.', amenities: ['Pool', 'Free WiFi', 'Spa', 'Restaurant'] },
        { id: 2, name: 'Spice Village CGH Earth', location: 'Thekkady, Kerala', price: 8200, rating: 4.9, img: 'https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg', description: 'Set in a spice garden, this eco-resort offers a tranquil escape with thatched-roof villas and a deep connection to nature.', amenities: ['Eco-friendly', 'Pool', 'Nature Walks', 'Restaurant'] },
        { id: 3, name: 'Vythiri Resort', location: 'Wayanad, Kerala', price: 7500, rating: 4.7, img: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg', description: 'A jungle hideaway nestled in the rainforest of Wayanad, offering unique treehouse accommodations and unparalleled tranquility.', amenities: ['Treehouses', 'Spa', 'Pool', 'Free WiFi'] },
        { id: 4, name: 'The Oberoi, Gurgaon', location: 'Gurgaon, Haryana', price: 12000, rating: 4.9, img: 'https://images.pexels.com/photos/2034335/pexels-photo-2034335.jpeg', description: 'A futuristic hotel known for its exceptional service, spacious rooms, and a stunning swimming pool.', amenities: ['24/7 Service', 'Pool', 'Gym', 'Fine Dining'] },
        { id: 5, name: 'Taj Lake Palace', location: 'Udaipur, Rajasthan', price: 25000, rating: 5.0, img: 'https://images.pexels.com/photos/70441/pexels-photo-70441.jpeg', description: 'A spectacular palace floating on Lake Pichola, offering a glimpse into royal heritage with breathtaking views.', amenities: ['Heritage', 'Spa', 'Boat Rides', 'Rooftop Restaurant'] },
        { id: 6, name: 'Wildflower Hall', location: 'Shimla, Himachal Pradesh', price: 18000, rating: 4.8, img: 'https://images.pexels.com/photos/6587900/pexels-photo-6587900.jpeg', description: 'Nestled in the Himalayas, this luxury resort offers outdoor activities and an indulgent spa in a fairytale setting.', amenities: ['Mountain View', 'Heated Pool', 'Spa', 'Hiking'] },
        { id: 7, name: 'Amanbagh', location: 'Alwar, Rajasthan', price: 35000, rating: 4.9, img: 'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg', description: 'A modern-day Mughal palace in a secluded valley, offering ultimate privacy and luxury.', amenities: ['Private Villas', 'Pool', 'Yoga', 'Wellness Center'] },
        { id: 8, name: 'The Leela Palace', location: 'New Delhi, Delhi', price: 15000, rating: 4.8, img: 'https://images.pexels.com/photos/161758/governor-s-mansion-montgomery-alabama-grand-staircase-161758.jpeg', description: 'An epitome of luxury in the capital city, known for its opulent decor and world-class service.', amenities: ['Rooftop Pool', 'Spa', 'Fine Dining', 'Butler Service'] },
        { id: 9, name: 'Evolve Back', location: 'Coorg, Karnataka', price: 22000, rating: 4.9, img: 'https://images.pexels.com/photos/2507007/pexels-photo-2507007.jpeg', description: 'Amidst coffee and spice plantations, this resort offers private pool villas and a deep dive into local culture.', amenities: ['Private Pool', 'Plantation Tours', 'Spa', 'Restaurant'] },
        { id: 10, name: 'Glenburn Tea Estate', location: 'Darjeeling, West Bengal', price: 16000, rating: 4.8, img: 'https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg', description: 'A charming tea planter\'s estate with stunning views of the Kanchenjunga mountain range.', amenities: ['Tea Tasting', 'Mountain View', 'Hiking', 'Fireplace'] },
        { id: 11, name: 'The Tamara Coorg', location: 'Coorg, Karnataka', price: 19000, rating: 4.7, img: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg', description: 'Luxury cottages on stilts in the middle of a lush plantation, offering a unique and romantic experience.', amenities: ['Luxury Cottages', 'Fine Dining', 'Nature Walks', 'Spa'] },
        { id: 12, name: 'Suryagarh', location: 'Jaisalmer, Rajasthan', price: 17000, rating: 4.8, img: 'https://images.pexels.com/photos/276671/pexels-photo-276671.jpeg', description: 'A magnificent fortress hotel in the Thar Desert that brings the magic of old-world royalty to life.', amenities: ['Desert Safaris', 'Pool', 'Heritage', 'Folk Music'] },
        { id: 13, name: 'Ahilya Fort', location: 'Maheshwar, Madhya Pradesh', price: 14000, rating: 4.9, img: 'https://images.pexels.com/photos/221457/pexels-photo-221457.jpeg', description: 'A historic fort-hotel on the banks of the Narmada river, offering a serene and authentic experience.', amenities: ['River View', 'Heritage', 'Boat Trips', 'Organic Food'] },
        { id: 14, name: 'Neeleshwar Hermitage', location: 'Kasaragod, Kerala', price: 11000, rating: 4.7, img: 'https://images.pexels.com/photos/1268855/pexels-photo-1268855.jpeg', description: 'A tranquil beachside retreat with traditional cottages, focusing on wellness and relaxation.', amenities: ['Beach Access', 'Yoga', 'Ayurveda Spa', 'Pool'] },
        { id: 15, name: 'Ri Kynjai', location: 'Shillong, Meghalaya', price: 9500, rating: 4.6, img: 'https://images.pexels.com/photos/1287460/pexels-photo-1287460.jpeg', description: 'Overlooking the serene Umiam Lake, this resort blends Khasi architecture with modern comforts.', amenities: ['Lake View', 'Spa', 'Traditional Cuisine', 'Boating'] },
        // --- Add more hotels here to reach 30-40 ---
    ];

    const listingsContainer = document.getElementById('hotel-listings');
    const seeMoreBtn = document.getElementById('see-more-btn');
    const modal = document.getElementById('hotel-modal');
    const closeModalBtn = document.getElementById('modal-close-btn');

    const ITEMS_PER_PAGE = 15;
    let itemsDisplayed = 0;

    // --- RENDER FUNCTION ---
    // Creates HTML for each hotel card and adds it to the page
    const renderHotels = (hotels) => {
        let hotelHtml = '';
        hotels.forEach(hotel => {
            hotelHtml += `
                <div class="hotel-card" data-hotel-id="${hotel.id}">
                    <img src="${hotel.img}" alt="${hotel.name}" class="card-image">
                    <div class="card-content">
                        <h3>${hotel.name}</h3>
                        <p class="card-location">${hotel.location}</p>
                        <div class="card-footer">
                            <p class="card-price">₹${hotel.price.toLocaleString('en-IN')} / <span>night</span></p>
                            <div class="card-rating">
                                <i class="fa-solid fa-star"></i>
                                <span>${hotel.rating}</span>
                            </div>
                        </div>
                        <button class="book-now-btn">Book Now</button>
                    </div>
                </div>
            `;
        });
        listingsContainer.innerHTML += hotelHtml;
        itemsDisplayed += hotels.length;

        // After rendering, observe the new cards for animation
        observeCards();
    };
    
    // --- LOAD MORE FUNCTIONALITY ---
    const loadMoreItems = () => {
        const toDisplay = allHotels.slice(itemsDisplayed, itemsDisplayed + ITEMS_PER_PAGE);
        if (toDisplay.length > 0) {
            renderHotels(toDisplay);
        }
        // Hide "See More" button if all items are displayed
        if (itemsDisplayed >= allHotels.length) {
            seeMoreBtn.style.display = 'none';
        }
    };

    seeMoreBtn.addEventListener('click', loadMoreItems);
    
    // --- SCROLL ANIMATION ---
    const observeCards = () => {
        const cards = document.querySelectorAll('.hotel-card:not(.is-visible)');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target); // Stop observing after animation
                }
            });
        }, { threshold: 0.1 }); // Trigger when 10% of the card is visible

        cards.forEach(card => observer.observe(card));
    };

    // --- MODAL FUNCTIONALITY ---
    const openModal = (hotel) => {
        document.getElementById('main-modal-image').src = hotel.img;
        document.getElementById('modal-hotel-name').textContent = hotel.name;
        document.getElementById('modal-hotel-location').textContent = hotel.location;
        document.getElementById('modal-hotel-price').innerHTML = `₹${hotel.price.toLocaleString('en-IN')} / <span>night</span>`;
        document.getElementById('modal-hotel-description').textContent = hotel.description;
        
        const ratingContainer = document.getElementById('modal-hotel-rating');
        ratingContainer.innerHTML = '';
        for (let i = 0; i < 5; i++) {
            ratingContainer.innerHTML += `<i class="fa-solid fa-star ${i < Math.floor(hotel.rating) ? '' : 'fa-regular'}"></i>`;
        }
        ratingContainer.innerHTML += ` (${hotel.rating})`;

        const amenitiesContainer = document.getElementById('modal-hotel-amenities');
        amenitiesContainer.innerHTML = hotel.amenities.map(item => `<li>${item}</li>`).join('');

        modal.classList.add('is-open');
        document.body.style.overflow = 'hidden'; // Prevent background scroll
    };

    const closeModal = () => {
        modal.classList.remove('is-open');
        document.body.style.overflow = 'auto';
    };

    listingsContainer.addEventListener('click', (e) => {
        const card = e.target.closest('.hotel-card');
        if (card && !e.target.matches('.book-now-btn')) { // Open modal if card is clicked, but not the book button
            const hotelId = card.dataset.hotelId;
            const hotelData = allHotels.find(h => h.id == hotelId);
            openModal(hotelData);
        }
    });

    closeModalBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) { // Close modal if clicking on the background overlay
            closeModal();
        }
    });


    // --- INITIAL LOAD ---
    loadMoreItems();

});