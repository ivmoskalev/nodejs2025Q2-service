import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTrackDto } from './dto/create-track.dto';
import { UpdateTrackDto } from './dto/update-track.dto';
import { InMemoryDbService } from '../database/database.service';
import { Track } from '../interfaces';
import { randomUUID } from 'crypto';
import { TrackEntity } from './entities/track.entity';

@Injectable()
export class TracksService {
  constructor(private readonly db: InMemoryDbService) {}

  create(createTrackDto: CreateTrackDto): TrackEntity {
    const newTrack: Track = {
      id: randomUUID(),
      ...createTrackDto,
    };
    this.db.tracks.set(newTrack.id, newTrack);
    return new TrackEntity(newTrack);
  }

  findAll(): TrackEntity[] {
    return Array.from(this.db.tracks.values()).map(
      (track) => new TrackEntity(track),
    );
  }

  findOne(id: string): TrackEntity {
    const track = this.db.tracks.get(id);
    if (!track) {
      throw new NotFoundException('Track not found');
    }
    return new TrackEntity(track);
  }

  update(id: string, updateTrackDto: UpdateTrackDto): TrackEntity {
    const track = this.db.tracks.get(id);
    if (!track) {
      throw new NotFoundException('Track not found');
    }

    const updatedTrack: Track = {
      ...track,
      ...updateTrackDto,
    };

    this.db.tracks.set(id, updatedTrack);
    return new TrackEntity(updatedTrack);
  }

  remove(id: string): void {
    const track = this.db.tracks.get(id);
    if (!track) {
      throw new NotFoundException('Track not found');
    }
    this.db.deleteTrack(id);
  }
}
