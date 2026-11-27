'use client';

import { useEffect } from 'react';
import Header from '../components/Header';
import HeroSlider from '../components/HeroSlider';
import ScrollFruitLayer from '../components/ScrollFruitLayer';
import Marquee from '../components/Marquee';
import ShopSection from '../components/ShopSection';
import NutritionLab from '../components/NutritionLab';
import StorySection from '../components/StorySection';
import ReviewsSection from '../components/ReviewsSection';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';
import CartDrawer from '../components/CartDrawer';
import AuthModal from '../components/AuthModal';
import QuickViewModal from '../components/QuickViewModal';

export default function HomePage() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((ent) => {
          if (ent.isIntersecting) {
            ent.target.classList.add('is-in');
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, []);

  return (
    <main>
      <Header />
      <HeroSlider />
      <ScrollFruitLayer />
      <Marquee />
      <ShopSection />
      <NutritionLab />
      <StorySection />
      <ReviewsSection />
      <Newsletter />
      <Footer />

      {/* Slide-over & Modals */}
      <CartDrawer />
      <AuthModal />
      <QuickViewModal />
    </main>
  );
}
