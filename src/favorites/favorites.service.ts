import {
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { InMemoryDbService } from '../database/database.service';
import { FavoritesReponseEntity } from './entities/favorite.entity';

@Injectable()
export class FavoritesService {
  constructor(private readonly db: InMemoryDbService) {}

  findAll(): FavoritesReponseEntity {
    const { artists, albums, tracks } = this.db.favorites;
    return {
      artists: artists.map((id) => this.db.artists.get(id)).filter(Boolean),
      albums: albums.map((id) => this.db.albums.get(id)).filter(Boolean),
      tracks: tracks.map((id) => this.db.tracks.get(id)).filter(Boolean),
    };
  }

  addTrack(id: string) {
    const track = this.db.tracks.get(id);
    if (!track) {
      throw new UnprocessableEntityException('Track not found');
    }
    this.db.favorites.tracks.push(id);
  }

  removeTrack(id: string) {
    const trackIndex = this.db.favorites.tracks.findIndex(
      (trackId) => trackId === id,
    );
    if (trackIndex === -1) {
      throw new NotFoundException('Track is not in favorites');
    }
    this.db.favorites.tracks.splice(trackIndex, 1);
  }

  addAlbum(id: string) {
    const album = this.db.albums.get(id);
    if (!album) {
      throw new UnprocessableEntityException('Album not found');
    }
    this.db.favorites.albums.push(id);
  }

  removeAlbum(id: string) {
    const albumIndex = this.db.favorites.albums.findIndex(
      (albumId) => albumId === id,
    );
    if (albumIndex === -1) {
      throw new NotFoundException('Album is not in favorites');
    }
    this.db.favorites.albums.splice(albumIndex, 1);
  }

  addArtist(id: string) {
    const artist = this.db.artists.get(id);
    if (!artist) {
      throw new UnprocessableEntityException('Artist not found');
    }
    this.db.favorites.artists.push(id);
  }

  removeArtist(id: string) {
    const artistIndex = this.db.favorites.artists.findIndex(
      (artistId) => artistId === id,
    );
    if (artistIndex === -1) {
      throw new NotFoundException('Artist is not in favorites');
    }
    this.db.favorites.artists.splice(artistIndex, 1);
  }
}
