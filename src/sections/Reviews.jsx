import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star, Send, User } from 'lucide-react';

const defaultReviews = [
  {
    name: 'Aditya Naidu',
    location: 'MVP Colony, Vizag',
    rating: 5,
    comment: 'CraveMaster is a total lifesaver for late-night studying! Since they operate from 5:00 PM to 2:00 AM, I can order a piping hot Paneer Tikka Pizza and a thick shake at midnight. Super fast delivery directly to MVP Colony!',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face'
  },
  {
    name: 'Priya Y.',
    location: 'Maddilapalem, Vizag',
    rating: 5,
    comment: 'The Hazelnut Brownie Thick Shake here is out of this world! It was delivered free within Maddilapalem since my flat is under 3 KM. The tamper-proof packing keeps everything hygienic and cold even at 1:00 AM.',
    avatar: 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=150&h=150&fit=crop&crop=face'
  },
  {
    name: 'Karan Kumar',
    location: 'Shankarmatam Road, Vizag',
    rating: 5,
    comment: 'Living right beside the Maruti Suzuki spares store, they delivered my Chicken Cheese Burger in under 15 minutes! Extremely juicy patty and melting cheese. Outstanding that Vizag finally has a top-tier late night cloud kitchen serving till 2:00 AM!',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face'
  },
  {
    name: 'Sravani Patnaik',
    location: 'Venkojipalem, Vizag',
    rating: 5,
    comment: "Ordered the Burger + Fries + Shake combo at 1:30 AM. The delivery was fast, the fries were crispy, and the packing was hot-sealed. Standard delivery charges apply beyond 5 KM to Venkojipalem, but it's 100% worth every rupee!",
    avatar: 'https://images.unsplash.com/photo-1614283233556-f35b0c801ef1?w=150&h=150&fit=crop&crop=face'
  }
];

const Reviews = () => {
  const [reviews, setReviews] = useState(() => {
    const savedReviews = localStorage.getItem('cravemaster_reviews');
    return savedReviews ? JSON.parse(savedReviews) : defaultReviews;
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [newReview, setNewReview] = useState({ name: '', location: 'MVP Colony', rating: 5, comment: '' });
  const [hoverRating, setHoverRating] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('cravemaster_reviews', JSON.stringify(reviews));
  }, [reviews]);

  // Autoplay slider
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % reviews.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  const handlePrev = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % reviews.length);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newReview.name.trim() || !newReview.comment.trim()) return;

    const maleAvatars = [
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face'
    ];
    const femaleAvatars = [
      'https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=150&h=150&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1614283233556-f35b0c801ef1?w=150&h=150&fit=crop&crop=face'
    ];

    // Pick a random avatar
    const allAvatars = [...maleAvatars, ...femaleAvatars];
    const randomAvatar = allAvatars[Math.floor(Math.random() * allAvatars.length)];

    const createdReview = {
      name: newReview.name,
      location: `${newReview.location}, Vizag`,
      rating: newReview.rating,
      comment: newReview.comment,
      avatar: randomAvatar
    };

    const updatedReviews = [...reviews, createdReview];
    setReviews(updatedReviews);
    
    // Jump carousel to the newly submitted review immediately
    setActiveIndex(updatedReviews.length - 1);

    setIsSuccess(true);
    setNewReview({ name: '', location: 'MVP Colony', rating: 5, comment: '' });

    setTimeout(() => {
      setIsSuccess(false);
    }, 4000);
  };

  const handleRatingClick = (ratingValue) => {
    setNewReview({ ...newReview, rating: ratingValue });
  };

  const localList = ['MVP Colony', 'Shankarmatam Road', 'Maddilapalem', 'Venkojipalem', 'Isukathota', 'Hanumanthawaka', 'Gajuwaka', 'Seethammadhara'];

  return (
    <section id="reviews" className="py-20 bg-brand-dark relative overflow-hidden">
      <div className="absolute top-1/2 right-1/4 w-96 h-96 rounded-full bg-brand-yellow/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-brand-orange/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-black uppercase tracking-widest text-brand-orange">
            HAPPY FOODIES
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-brand-light font-serif">
            What Vizag Customers Say
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-brand-orange to-brand-yellow mx-auto rounded-full mt-4" />
          <p className="text-brand-silver text-sm sm:text-base pt-2">
            Read real feedback from food lovers across Visakhapatnam, and share your own experience live on our site!
          </p>
        </div>

        {/* Split Section Layout: Slider on Left, Submit Form on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Testimonial Slider Column (7 Cols) */}
          <div className="lg:col-span-7 space-y-6 relative">
            <div className="absolute top-0 left-6 text-brand-orange/10 pointer-events-none transform -translate-y-6">
              <Quote size={120} className="fill-current" />
            </div>

            <div className="glass-card rounded-3xl p-8 sm:p-12 relative z-10 border border-white/5 transition-all duration-500 hover:border-brand-orange/20 min-h-[320px] flex flex-col justify-between text-left">
              <div className="space-y-6">
                {/* Rating */}
                <div className="flex space-x-1">
                  {[...Array(reviews[activeIndex]?.rating || 5)].map((_, i) => (
                    <Star key={i} size={18} className="fill-brand-yellow text-brand-yellow" />
                  ))}
                </div>

                {/* Comment Text */}
                <p className="text-lg font-medium text-brand-light leading-relaxed italic font-serif">
                  "{reviews[activeIndex]?.comment}"
                </p>
              </div>

              {/* Reviewer Meta info */}
              <div className="flex items-center space-x-4 pt-6 border-t border-white/5 mt-6">
                <img
                  src={reviews[activeIndex]?.avatar}
                  alt={reviews[activeIndex]?.name}
                  className="w-14 h-14 rounded-full border-2 border-brand-orange/40 object-cover"
                />
                <div className="text-left">
                  <h4 className="font-extrabold text-brand-light text-base">
                    {reviews[activeIndex]?.name}
                  </h4>
                  <p className="text-xs text-brand-orange font-bold uppercase tracking-wider">
                    {reviews[activeIndex]?.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Slider controls */}
            <div className="flex items-center justify-between z-10 relative">
              <div className="flex space-x-4">
                <button
                  onClick={handlePrev}
                  className="p-3 rounded-full bg-brand-gray border border-white/5 text-brand-silver hover:bg-brand-orange hover:text-brand-black transition-all hover:scale-105 cursor-pointer shadow-lg"
                  aria-label="Previous Review"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={handleNext}
                  className="p-3 rounded-full bg-brand-gray border border-white/5 text-brand-silver hover:bg-brand-orange hover:text-brand-black transition-all hover:scale-105 cursor-pointer shadow-lg"
                  aria-label="Next Review"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              {/* Dot Indicators */}
              <div className="flex space-x-1.5 overflow-x-auto no-scrollbar max-w-[150px]">
                {reviews.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      activeIndex === idx ? 'w-4 bg-brand-orange' : 'w-1.5 bg-brand-gray'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Review Submission Form Column (5 Cols) */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              className="glass-card rounded-3xl p-6 sm:p-8 border border-white/5 space-y-4 text-left relative overflow-hidden"
            >
              <div className="space-y-1">
                <h3 className="text-lg font-black text-brand-light uppercase tracking-wider flex items-center space-x-2">
                  <User size={18} className="text-brand-orange" />
                  <span>Write a Review</span>
                </h3>
                <p className="text-xs text-brand-silver">
                  Share your experience live. It will immediately show in our review section slider!
                </p>
              </div>

              <div className="space-y-3.5 pt-2">
                {/* Star selection */}
                <div>
                  <label className="block text-xs font-bold text-brand-silver uppercase tracking-wider mb-1.5">
                    Your Rating
                  </label>
                  <div className="flex items-center space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => handleRatingClick(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="text-brand-silver hover:text-brand-yellow transition-colors cursor-pointer"
                      >
                        <Star
                          size={24}
                          className={`${
                            star <= (hoverRating || newReview.rating)
                              ? 'fill-brand-yellow text-brand-yellow'
                              : 'text-brand-silver/30'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-xs font-bold text-brand-silver uppercase tracking-wider mb-1.5">
                    Your Name
                  </label>
                  <input
                    required
                    type="text"
                    value={newReview.name}
                    onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                    placeholder="e.g. Ramesh Naidu"
                    className="w-full px-3 py-2.5 text-sm bg-brand-black border border-white/5 focus:border-brand-orange rounded-xl text-brand-light focus:outline-none transition-colors placeholder:text-brand-silver/30"
                  />
                </div>

                {/* Location Neighborhood selector */}
                <div>
                  <label className="block text-xs font-bold text-brand-silver uppercase tracking-wider mb-1.5">
                    Your Neighborhood (Vizag)
                  </label>
                  <select
                    value={newReview.location}
                    onChange={(e) => setNewReview({ ...newReview, location: e.target.value })}
                    className="w-full px-3 py-2.5 text-sm bg-brand-black border border-white/5 focus:border-brand-orange rounded-xl text-brand-light focus:outline-none transition-colors"
                  >
                    {localList.map((loc) => (
                      <option key={loc} value={loc} className="bg-brand-dark">
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Feedback Comment */}
                <div>
                  <label className="block text-xs font-bold text-brand-silver uppercase tracking-wider mb-1.5">
                    Review Comment
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={newReview.comment}
                    onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                    placeholder="Tell us about the pizza crust, burger patty, milkshakes, or delivery speed..."
                    className="w-full px-3 py-2.5 text-sm bg-brand-black border border-white/5 focus:border-brand-orange rounded-xl text-brand-light focus:outline-none transition-colors placeholder:text-brand-silver/30"
                  />
                </div>

                <button
                  type="submit"
                  className={`w-full py-3.5 rounded-xl font-black uppercase text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                    isSuccess
                      ? 'bg-green-600 text-white'
                      : 'bg-brand-orange hover:bg-brand-orange/95 text-brand-black shadow-lg orange-glow hover:scale-[1.01]'
                  }`}
                  disabled={isSuccess}
                >
                  {isSuccess ? (
                    <span>Review Submitted Successfully!</span>
                  ) : (
                    <>
                      <Send size={13} />
                      <span>Submit Review Live</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Reviews;
