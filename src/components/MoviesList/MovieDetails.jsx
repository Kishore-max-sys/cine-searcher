import { Modal, Typography } from "neetoui";

const MovieDetails = ({
  title,
  genre,
  poster,
  plot,
  director,
  actors,
  boxOffice,
  year,
  runtime,
  language,
  rated,
}) => {
  const genres = genre
    ?.split(", ")
    ?.map((genre, index) => ({ id: index + 1, name: genre }));

  return (
    <>
      <Modal.Header className="mb-4 flex flex-col justify-start gap-3">
        <Typography
          className="hyphens-none break-normal text-left font-inter font-bold"
          style="h3"
        >
          {title}
        </Typography>
        <div className="flex gap-2">
          {genres?.map(genre => (
            <Typography
              className="neeto-ui-rounded-lg bg-gray-100 px-2 py-0 font-inter font-medium"
              key={genre.id}
              style="body3"
            >
              {genre.name}
            </Typography>
          ))}
        </div>
      </Modal.Header>
      <Modal.Body className="mb-2 flex items-center justify-center gap-14">
        <img
          alt={title}
          className="neeto-ui-rounded-md h-full w-full min-w-0 flex-1 object-cover"
          src={poster}
          onError={e => {
            e.currentTarget.src = "/placeholder.png";
          }}
        />
        <div className="flex flex-1 flex-col gap-2 font-inter font-medium text-gray-500">
          <Typography className="mb-2 font-inter italic">{plot}</Typography>
          <Typography>
            <b className="text-black">Director:</b> {director}
          </Typography>
          <Typography>
            <b className="text-black">Actors:</b> {actors}
          </Typography>
          <Typography>
            <b className="text-black">Box Office:</b> {boxOffice}
          </Typography>
          <Typography>
            <b className="text-black">Year:</b> {year}
          </Typography>
          <Typography>
            <b className="text-black">Runtime:</b> {runtime}
          </Typography>
          <Typography>
            <b className="text-black">language:</b> {language}
          </Typography>
          <Typography>
            <b className="text-black">Rated:</b> {rated}
          </Typography>
        </div>
      </Modal.Body>
    </>
  );
};

export default MovieDetails;
