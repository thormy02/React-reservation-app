import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Homepage.css'; // Asumo que tienes un archivo CSS para los estilos
import bruschetta from './resources/photos/bruchetta.svg'
import lemon from './resources/photos/lemon.jpg'
import MarioA from './resources/photos/MarioA.jpg'
import Mariob from './resources/photos/Mariob.jpg'

const menuSpecials = [
    {
        id: 1,
        name: 'Greek Salad',
        price: '€12.99',
        description: 'Our delicious mix of tomato, onion, cucumber, olives, and feta cheese, dressed with our special vinaigrette.',
        imagePlaceholder: "/photos/restauranfood.jpg"
    },
    {
        id: 2,
        name: 'Bruschetta',
        price: '€8.50',
        description: 'Toasted bread rubbed with garlic, topped with fresh tomatoes, basil, and a drizzle of extra virgin olive oil.',
        imagePlaceholder: bruschetta
    },
    {
        id: 3,
        name: 'Lemon Tart',
        price: '€6.99',
        description: "Our customers' favorite dessert. Homemade tart with a lemon zest and a crunchy butter crust.",
        imagePlaceholder: lemon

    },
];

const testimonials = [
    { id: 1, rating: 5, name: 'Sara L.', text: 'The best place to eat in town. The Greek salad is spectacular.', avatar: 'https://placehold.co/50x50/F4CE14/495E57?text=SL' },
    { id: 2, rating: 5, name: 'Marcos P.', text: 'Friendly staff and cozy atmosphere. The lemon tart is a must-try.', avatar: 'https://placehold.co/50x50/495E57/FBDABD?text=MP' },
    { id: 3, rating: 4, name: 'Elena G.', text: 'Excellent value for money. I loved the decoration and the service attention.', avatar: 'https://placehold.co/50x50/FBDABD/495E57?text=EG' },
    { id: 4, rating: 5, name: 'Javier M.', text: 'Authentic Mediterranean food! I will come back with my friends soon.', avatar: 'https://placehold.co/50x50/F4CE14/495E57?text=JM' },
];

const StarIcon = ({ fill = 'var(--color-primary-yellow)' }) => (
    <svg className="star-icon" fill={fill} viewBox="0 0 24 24" stroke="none">
        <path d="M12 .587l3.64 7.554 8.358 1.21-6.046 5.894 1.427 8.324L12 18.29l-7.379 3.879 1.427-8.324-6.046-5.894 8.358-1.21L12 .587z" />
    </svg>
);

const Rating = ({ count }) => (
    <div className="rating-stars-container">
        {[...Array(5)].map((_, i) => (
            <StarIcon key={i} fill={i < count ? 'var(--color-primary-yellow)' : '#E5E7EB'} />
        ))}
    </div>
);

// --- 1. Sección de Especiales (Specials) ---

const SpecialCard = ({ special }) => (
    <div className="card-special">
        <img src={special.imagePlaceholder} alt={special.name} className="card-image" />

        <div className="card-content">
            <div className="card-header">
                <h3 className="card-title">{special.name}</h3>
                <p className="card-price">{special.price}</p>
            </div>

            <p className="card-description">{special.description}</p>

            <button class Name="card-button">
                Order Now
                <svg className="card-button-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="18" r="3" /><circle cx="6" cy="18" r="3" /><path d="M8 18h2a1 1 0 0 0 1-1V3h4V10" /><path d="M10 4h1a2 2 0 0 1 2 2v2" /></svg>
            </button>
        </div>
    </div>
);

const Specials = () => (
    <section className="section-specials">
        <div className="specials-container">
            <div className="specials-header">
                <h2 className="specials-title">This Week's Specials</h2>
                <button className="specials-button">
                    Full Menu
                </button>
            </div>
            <div className="specials-grid">
                {menuSpecials.map(special => (
                    <SpecialCard key={special.id} special={special} />
                ))}
            </div>
        </div>
    </section>
);

// --- 2. Sección de Testimonios (Testimonials) ---

const TestimonialCard = ({ review }) => (
    <div className="card-testimonial">
        <div className="testimonial-avatar-box">
            <img src={review.avatar} alt={`Avatar of ${review.name}`} className="testimonial-avatar" />
        </div>
        <Rating count={review.rating} />
        <h4 className="testimonial-name">{review.name}</h4>
        <p className="testimonial-text">"{review.text}"</p>
    </div>
);

const Testimonials = () => (
    <section className="section-testimonials">
        <div className="testimonials-container">
            <h2 className="testimonials-title">What Our Customers Say</h2>
            <div className="testimonials-grid">
                {testimonials.map(review => (
                    <TestimonialCard key={review.id} review={review} />
                ))}
            </div>
        </div>
    </section>
);

// --- 3. Sección Sobre Nosotros (About Us) ---

const AboutUs = () => (
    <section className="section-about">
        <div className="about-container">
            <div className="about-content">
                <h2 className="about-title">Our Story at Little Lemon</h2>
                <p className="about-text">
                    Little Lemon was born from a passion for authentic Mediterranean cuisine, fusing grandmother's recipes with a modern, fresh twist. Since day one, our goal has been to offer a memorable culinary experience, using only the freshest, seasonal ingredients.
                </p>
                <p className="about-text-secondary">
                    We are two brothers, Mario and Adrian, who dreamed of bringing a piece of their Italian and Greek roots to the city. Come and discover our commitment to quality and flavor in a cozy, family-friendly atmosphere.
                </p>
                <button className="about-button">
                    Meet Our Chefs
                </button>
            </div>

            <div className="about-images-box">
                <img
                    src={MarioA}
                    alt="Chef Mario"
                    className="about-image-top"
                />
                <img
                    src={Mariob}
                    alt="Restaurant Team"
                    className="about-image-bottom"
                />
            </div>
        </div>
    </section>
);

// --- Componente principal de la Homepage ---

const Homepage = () => {

    const navigate = useNavigate();

    const handleReservationClick = () => {
        navigate('/Reservation');
    };

    return (
        <main className="homepage-main">
            <div className="homepage-hero">
                <div className="hero-content">
                    <h1 className="hero-title">Little Lemon Chicago</h1>
                    <p className="hero-text">We are a family-owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.</p>
                    <button onClick={handleReservationClick} className="hero-button">
                        Reserve a Table
                    </button>
                </div>
            </div>

            {/* 2. New Content Sections */}
            <Specials />
            <Testimonials />
            <AboutUs />
        </main>
    );
};

export default Homepage;
