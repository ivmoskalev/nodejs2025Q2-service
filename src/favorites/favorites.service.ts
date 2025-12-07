import {
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { FavoritesReponseEntity } from './entities/favorite.entity';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

@Injectable()
export class FavoritesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<FavoritesReponseEntity> {
    const favoriteArtists = await this.prisma.favoriteArtist.findMany({
      include: { artist: true },
    });
    const favoriteAlbums = await this.prisma.favoriteAlbum.findMany({
      include: { album: true },
    });
    const favoriteTracks = await this.prisma.favoriteTrack.findMany({
      include: { track: true },
    });

    return {
      artists: favoriteArtists.map((fav) => fav.artist),
      albums: favoriteAlbums.map((fav) => fav.album),
      tracks: favoriteTracks.map((fav) => fav.track),
    };
  }

  async addTrack(id: string): Promise<void> {
    try {
      await this.prisma.favoriteTrack.create({ data: { trackId: id } });
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2003' // Foreign key constraint failed
      ) {
        throw new UnprocessableEntityException('Track not found');
      }
      throw error;
    }
  }

  async removeTrack(id: string): Promise<void> {
    try {
      await this.prisma.favoriteTrack.delete({ where: { trackId: id } });
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2025' // Record not found
      ) {
        throw new NotFoundException('Track is not in favorites');
      }
      throw error;
    }
  }

  async addAlbum(id: string): Promise<void> {
    try {
      await this.prisma.favoriteAlbum.create({ data: { albumId: id } });
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new UnprocessableEntityException('Album not found');
      }
      throw error;
    }
  }

  async removeAlbum(id: string): Promise<void> {
    try {
      await this.prisma.favoriteAlbum.delete({ where: { albumId: id } });
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException('Album is not in favorites');
      }
      throw error;
    }
  }

  async addArtist(id: string): Promise<void> {
    try {
      await this.prisma.favoriteArtist.create({ data: { artistId: id } });
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new UnprocessableEntityException('Artist not found');
      }
      throw error;
    }
  }

  async removeArtist(id: string): Promise<void> {
    try {
      await this.prisma.favoriteArtist.delete({ where: { artistId: id } });
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException('Artist is not in favorites');
      }
      throw error;
    }
  }
}
