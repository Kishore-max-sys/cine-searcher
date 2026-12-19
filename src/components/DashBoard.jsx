import MoviesList from "./MoviesList";
import ViewHistory from "./ViewHistory";

const DashBoard = () => (
  <div className="flex justify-center gap-12">
    <MoviesList />
    <ViewHistory />
  </div>
);

export default DashBoard;
