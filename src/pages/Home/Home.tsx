import {
  HeroSection,
  ProductsOverview,
  ARPreviewSection,
  ProcessOverview,
  TestimonialsSection,
} from './sections';

const Home: React.FC = () => {
  return (
    <>
      <HeroSection />
      <ProductsOverview />
      <ARPreviewSection />
      <ProcessOverview />
      <TestimonialsSection />
    </>
  );
};

export default Home;
