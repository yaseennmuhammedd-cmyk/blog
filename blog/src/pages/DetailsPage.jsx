import Navbar from "../components/Navbar";
import BlogDetails from "../components/BlogDetails";
import Footer from "../components/Footer";

export default function DetailsPage() {
  return (
    <div className="min-h-screen bg-[#F8F6FF]">
      <Navbar />

      <main className="pt-20">
        <BlogDetails />
      </main>

      <Footer />
    </div>
  );
}