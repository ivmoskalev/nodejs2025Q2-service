import { Album, Artist, Track } from '../../interfaces';

export class FavoritesReponseEntity {
  artists: Artist[];
  albums: Album[];
  tracks: Track[];
}
