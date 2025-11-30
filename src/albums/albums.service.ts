import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAlbumDto } from './dto/create-album.dto';
import { UpdateAlbumDto } from './dto/update-album.dto';
import { InMemoryDbService } from '../database/database.service';
import { Album } from '../interfaces';
import { randomUUID } from 'crypto';
import { AlbumEntity } from './entities/album.entity';

@Injectable()
export class AlbumsService {
  constructor(private readonly db: InMemoryDbService) {}

  create(createAlbumDto: CreateAlbumDto): AlbumEntity {
    const newAlbum: Album = {
      id: randomUUID(),
      ...createAlbumDto,
    };
    this.db.albums.set(newAlbum.id, newAlbum);
    return new AlbumEntity(newAlbum);
  }

  findAll(): AlbumEntity[] {
    return Array.from(this.db.albums.values()).map(
      (album) => new AlbumEntity(album),
    );
  }

  findOne(id: string): AlbumEntity {
    const album = this.db.albums.get(id);
    if (!album) {
      throw new NotFoundException('Album not found');
    }
    return new AlbumEntity(album);
  }

  update(id: string, updateAlbumDto: UpdateAlbumDto): AlbumEntity {
    const album = this.db.albums.get(id);
    if (!album) {
      throw new NotFoundException('Album not found');
    }

    const updatedAlbum: Album = {
      ...album,
      ...updateAlbumDto,
    };

    this.db.albums.set(id, updatedAlbum);
    return new AlbumEntity(updatedAlbum);
  }

  remove(id: string): void {
    const album = this.db.albums.get(id);
    if (!album) {
      throw new NotFoundException('Album not found');
    }
    this.db.deleteAlbum(id);
  }
}
