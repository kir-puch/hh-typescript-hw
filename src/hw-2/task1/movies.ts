const genres = ['comedy', 'drama', 'action', 'horror', 'sci-fi'] as const;
type Genre = typeof genres[number];


interface Movie {
    id: number;
    title: string;
    year: number;
    rating: number;
    genre: Genre;
    description: string;
    director: string;
}

type SortBy = 'year' | 'rating' | 'title';

type MovieCard = Pick<Movie, 'id' | 'title' | 'year' | 'rating'>;
type MovieFull = Readonly<Movie>;

function filterByGenre(movies: Movie[], genre: Genre): Movie[] {
    return movies.filter(movie => movie.genre === genre);
}

function sortMovies(movies: Movie[], by: SortBy): Movie[] {
    // from https://stackoverflow.com/a/51169
    return [...movies].sort((a, b) => {
        if (by == 'title') return a.title.localeCompare(b.title); // by title
        else return b[by] - a[by]; // by year or rating
    })
}

function toCard(movie: Movie): MovieCard {
    const {id, title, year, rating} = movie;
    return {id, title, year, rating};
}

// i love how IntelliJ renders emoji
const GENRE_EMOJI: Record<Genre, string> = {
    'comedy': '🤣',
    'drama': '😱',
    'action': '🔥',
    'horror': '👻',
    'sci-fi': '🤖',
};