import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateArtistDto } from './dto/create-artist.dto';
import { UpdateArtistDto } from './dto/update-artist.dto';
import { PrismaService } from '../database/prisma.service';
import { ArtistEntity } from './entities/artist.entity';

@Injectable()
export class ArtistsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createArtistDto: CreateArtistDto): Promise<ArtistEntity> {
    const newArtist = await this.prisma.artist.create({
      data: createArtistDto,
    });
    return new ArtistEntity(newArtist);
  }

  async findAll(): Promise<ArtistEntity[]> {
    const artists = await this.prisma.artist.findMany();
    return artists.map((artist) => new ArtistEntity(artist));
  }

  async findOne(id: string): Promise<ArtistEntity> {
    const artist = await this.prisma.artist.findUnique({ where: { id } });
    if (!artist) {
      throw new NotFoundException('Artist not found');
    }
    return new ArtistEntity(artist);
  }

  async update(
    id: string,
    updateArtistDto: UpdateArtistDto,
  ): Promise<ArtistEntity> {
    try {
      const updatedArtist = await this.prisma.artist.update({
        where: { id },
        data: updateArtistDto,
      });
      return new ArtistEntity(updatedArtist);
    } catch (error) {
      if (error.code === 'P2025') {
        throw new NotFoundException('Artist not found');
      }
      throw error;
    }
  }

  async remove(id: string): Promise<void> {
    try {
      await this.prisma.artist.delete({ where: { id } });
    } catch (error) {
      if (error.code === 'P2025') {
        throw new NotFoundException('Artist not found');
      }
      throw error;
    }
  }
}
