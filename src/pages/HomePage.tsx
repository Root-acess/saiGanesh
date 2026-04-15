import Hero from '../components/sections/Hero';
import Rooms from '../components/sections/Rooms';
import Amenities from '../components/sections/Amenities';
import Gallery from '../components/sections/Gallery';
import Testimonials from '../components/sections/Testimonials';
import Location from '../components/sections/Location';
import Contact from '../components/sections/Contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Rooms />
      <Amenities />
      <Gallery />
      <Testimonials />
      <Location />
      <Contact />
    </>
  );
}
