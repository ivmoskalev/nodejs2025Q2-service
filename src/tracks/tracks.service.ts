import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTrackDto } from './dto/create-track.dto';
import { UpdateTrackDto } from './dto/update-track.dto';
import { PrismaService } from '../database/prisma.service';
import { TrackEntity } from './entities/track.entity';

@Injectable()
export class TracksService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createTrackDto: CreateTrackDto): Promise<TrackEntity> {
    const newTrack = await this.prisma.track.create({
      data: createTrackDto,
    });
    return new TrackEntity(newTrack);
  }

  async findAll(): Promise<TrackEntity[]> {
    const tracks = await this.prisma.track.findMany();
    return tracks.map((track) => new TrackEntity(track));
  }

  async findOne(id: string): Promise<TrackEntity> {
    const track = await this.prisma.track.findUnique({ where: { id } });
    if (!track) {
      throw new NotFoundException('Track not found');
    }
    return new TrackEntity(track);
  }

  async update(
    id: string,
    updateTrackDto: UpdateTrackDto,
  ): Promise<TrackEntity> {
    try {
      const updatedTrack = await this.prisma.track.update({
        where: { id },
        data: updateTrackDto,
      });
      return new TrackEntity(updatedTrack);
    } catch (error) {
      if (error.code === 'P2025') {
        throw new NotFoundException('Track not found');
      }
      throw error;
    }
  }

  async remove(id: string): Promise<void> {
    try {
      await this.prisma.track.delete({ where: { id } });
    } catch (error) {
      if (error.code === 'P2025') {
        throw new NotFoundException('Track not found');
      }
      throw error;
    }
  }
}
