import { Injectable } from '@nestjs/common';
import { User, Artist, Album, Track, Favorites } from '../interfaces';

@Injectable()
export class InMemoryDbService {
  readonly users = new Map<string, User>();
  readonly artists = new Map<string, Artist>();
  readonly albums = new Map<string, Album>();
  readonly tracks = new Map<string, Track>();
  readonly favorites: Favorites = {
    artists: [],
    albums: [],
    tracks: [],
  };

  deleteArtist(id: string) {
    const isDeleted = this.artists.delete(id);
    if (!isDeleted) return;

    this.albums.forEach((album) => {
      if (album.artistId === id) {
        album.artistId = null;
      }
    });

    this.tracks.forEach((track) => {
      if (track.artistId === id) {
        track.artistId = null;
      }
    });

    this.favorites.artists = this.favorites.artists.filter(
      (artistId) => artistId !== id,
    );
  }

  deleteAlbum(id: string) {
    const isDeleted = this.albums.delete(id);
    if (!isDeleted) return;

    this.tracks.forEach((track) => {
      if (track.albumId === id) {
        track.albumId = null;
      }
    });

    this.favorites.albums = this.favorites.albums.filter(
      (albumId) => albumId !== id,
    );
  }

  deleteTrack(id: string) {
    const isDeleted = this.tracks.delete(id);
    if (!isDeleted) return;

    this.favorites.tracks = this.favorites.tracks.filter(
      (trackId) => trackId !== id,
    );
  }
}
