import { ArrowRight, CalendarIcon, ClockIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import timeFormat from "../lib/timeFormat";
import { useAppContext } from "../context/AppContext";

const HeroSection = () => {
  const navigate = useNavigate();
  const { shows, image_base_url } = useAppContext();
  const movie = shows[0];

  if (!movie) {
    return null;
  }

  return (
    <div
      className="flex flex-col items-start justify-center gap-4 px-6 md:px-16 lg:px-36 bg-cover bg-center h-screen"
      style={{
        backgroundImage: `linear-gradient(to right, rgba(9, 9, 11, 0.9), rgba(9, 9, 11, 0.25)), url("${image_base_url}${movie.backdrop_path}")`,
      }}
    >
      <h1 className="text-5xl md:text-[70px] md:leading-18 font-semibold">
        {movie.title}
      </h1>

      <div className="flex items-center gap-4 text-gray-300">
        <span>{movie.genres.slice(0, 3).map((genre) => genre.name).join(" | ")}</span>
        <div className="flex items-center gap-1">
          <CalendarIcon className="w-4.5 h-4.5" />{" "}
          {new Date(movie.release_date).getFullYear()}
        </div>
        <div className="flex items-center gap-1">
          <ClockIcon className="w-4.5 h-4.5" /> {timeFormat(movie.runtime)}
        </div>
      </div>
      <p className="max-w-md text-gray-300">{movie.overview}</p>
      <button
        onClick={() => navigate("/movies")}
        className="flex items-center gap-1 px-6 py-3 text-sm bg-primary hover:bg-primary-dull transition rounded-full font-medium cursor-pointer"
      >
        Explore Movies
        <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
};

export default HeroSection;
