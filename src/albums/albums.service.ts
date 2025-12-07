import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAlbumDto } from './dto/create-album.dto';
import { UpdateAlbumDto } from './dto/update-album.dto';
import { PrismaService } from '../database/prisma.service';
import { AlbumEntity } from './entities/album.entity';

@Injectable()
export class AlbumsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createAlbumDto: CreateAlbumDto): Promise<AlbumEntity> {
    const newAlbum = await this.prisma.album.create({
      data: createAlbumDto,
    });
    return new AlbumEntity(newAlbum);
  }

  async findAll(): Promise<AlbumEntity[]> {
    const albums = await this.prisma.album.findMany();
    return albums.map((album) => new AlbumEntity(album));
  }

  async findOne(id: string): Promise<AlbumEntity> {
    const album = await this.prisma.album.findUnique({ where: { id } });
    if (!album) {
      throw new NotFoundException('Album not found');
    }
    return new AlbumEntity(album);
  }

  async update(
    id: string,
    updateAlbumDto: UpdateAlbumDto,
  ): Promise<AlbumEntity> {
    try {
      const updatedAlbum = await this.prisma.album.update({
        where: { id },
        data: updateAlbumDto,
      });
      return new AlbumEntity(updatedAlbum);
    } catch (error) {
      if (error.code === 'P2025') {
        throw new NotFoundException('Album not found');
      }
      throw error;
    }
  }

  async remove(id: string): Promise<void> {
    try {
      await this.prisma.album.delete({ where: { id } });
    } catch (error) {
      if (error.code === 'P2025') {
        throw new NotFoundException('Album not found');
      }
      throw error;
    }
  }
}
