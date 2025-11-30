import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateArtistDto } from './dto/create-artist.dto';
import { UpdateArtistDto } from './dto/update-artist.dto';
import { InMemoryDbService } from '../database/database.service';
import { Artist } from '../interfaces';
import { randomUUID } from 'crypto';
import { ArtistEntity } from './entities/artist.entity';

@Injectable()
export class ArtistsService {
  constructor(private readonly db: InMemoryDbService) {}

  create(createArtistDto: CreateArtistDto): ArtistEntity {
    const newArtist: Artist = {
      id: randomUUID(),
      ...createArtistDto,
    };
    this.db.artists.set(newArtist.id, newArtist);
    return new ArtistEntity(newArtist);
  }

  findAll(): ArtistEntity[] {
    return Array.from(this.db.artists.values()).map(
      (artist) => new ArtistEntity(artist),
    );
  }

  findOne(id: string): ArtistEntity {
    const artist = this.db.artists.get(id);
    if (!artist) {
      throw new NotFoundException('Artist not found');
    }
    return new ArtistEntity(artist);
  }

  update(id: string, updateArtistDto: UpdateArtistDto): ArtistEntity {
    const artist = this.db.artists.get(id);
    if (!artist) {
      throw new NotFoundException('Artist not found');
    }

    const updatedArtist: Artist = {
      ...artist,
      ...updateArtistDto,
    };

    this.db.artists.set(id, updatedArtist);
    return new ArtistEntity(updatedArtist);
  }

  remove(id: string): void {
    const artist = this.db.artists.get(id);
    if (!artist) {
      throw new NotFoundException('Artist not found');
    }
    this.db.deleteArtist(id);
  }
}
